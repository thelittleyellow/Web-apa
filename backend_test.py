import requests
import sys
import json
from datetime import datetime

class MedicalPhysicsAPITester:
    def __init__(self, base_url="https://medphysicsweb.preview.emergentagent.com"):
        self.base_url = base_url
        self.api_url = f"{base_url}/api"
        self.tests_run = 0
        self.tests_passed = 0
        self.test_results = []

    def run_test(self, name, method, endpoint, expected_status, data=None, description=""):
        """Run a single API test"""
        url = f"{self.api_url}/{endpoint}" if endpoint else f"{self.api_url}/"
        headers = {'Content-Type': 'application/json'}

        self.tests_run += 1
        print(f"\n🔍 Testing {name}...")
        print(f"   URL: {url}")
        if description:
            print(f"   Description: {description}")
        
        try:
            if method == 'GET':
                response = requests.get(url, headers=headers, timeout=10)
            elif method == 'POST':
                response = requests.post(url, json=data, headers=headers, timeout=10)
            elif method == 'DELETE':
                response = requests.delete(url, headers=headers, timeout=10)

            success = response.status_code == expected_status
            
            result = {
                "test_name": name,
                "endpoint": endpoint,
                "method": method,
                "expected_status": expected_status,
                "actual_status": response.status_code,
                "success": success,
                "response_size": len(response.text) if response.text else 0,
                "description": description
            }

            if success:
                self.tests_passed += 1
                print(f"✅ Passed - Status: {response.status_code}")
                
                # Try to parse JSON response for additional validation
                try:
                    json_response = response.json()
                    if isinstance(json_response, list):
                        print(f"   Response: List with {len(json_response)} items")
                        result["response_items"] = len(json_response)
                    elif isinstance(json_response, dict):
                        print(f"   Response: Object with keys: {list(json_response.keys())}")
                        result["response_keys"] = list(json_response.keys())
                except:
                    print(f"   Response: {response.text[:100]}...")
                
                self.test_results.append(result)
                return success, response.json() if response.text else {}
            else:
                print(f"❌ Failed - Expected {expected_status}, got {response.status_code}")
                print(f"   Response: {response.text[:200]}...")
                result["error_response"] = response.text[:200]
                self.test_results.append(result)
                return False, {}

        except Exception as e:
            print(f"❌ Failed - Error: {str(e)}")
            result = {
                "test_name": name,
                "endpoint": endpoint,
                "method": method,
                "expected_status": expected_status,
                "actual_status": "ERROR",
                "success": False,
                "error": str(e),
                "description": description
            }
            self.test_results.append(result)
            return False, {}

    def test_root_endpoint(self):
        """Test root API endpoint"""
        return self.run_test(
            "Root API Endpoint",
            "GET",
            "",
            200,
            description="Basic API health check"
        )

    def test_equipment_endpoints(self):
        """Test equipment-related endpoints"""
        print("\n📋 Testing Equipment Endpoints...")
        
        # Test get all equipment
        success, equipment_list = self.run_test(
            "Get All Equipment",
            "GET",
            "equipment",
            200,
            description="Fetch all laboratory equipment"
        )
        
        if success and equipment_list:
            # Test get specific equipment
            first_equipment = equipment_list[0]
            equipment_id = first_equipment.get('id')
            if equipment_id:
                self.run_test(
                    "Get Equipment Detail",
                    "GET",
                    f"equipment/{equipment_id}",
                    200,
                    description=f"Fetch details for equipment: {first_equipment.get('name', 'Unknown')}"
                )
            
            # Test invalid equipment ID
            self.run_test(
                "Get Invalid Equipment",
                "GET",
                "equipment/invalid-id",
                404,
                description="Test error handling for non-existent equipment"
            )
        
        return success

    def test_publications_endpoints(self):
        """Test publications-related endpoints"""
        print("\n📚 Testing Publications Endpoints...")
        
        # Test get all publications
        success, publications_list = self.run_test(
            "Get All Publications",
            "GET",
            "publications",
            200,
            description="Fetch all research publications"
        )
        
        if success and publications_list:
            # Test filter by tag
            first_pub = publications_list[0]
            if 'tags' in first_pub and first_pub['tags']:
                tag = first_pub['tags'][0]
                self.run_test(
                    "Filter Publications by Tag",
                    "GET",
                    f"publications?tag={tag}",
                    200,
                    description=f"Filter publications by tag: {tag}"
                )
        
        return success

    def test_staff_endpoints(self):
        """Test staff-related endpoints"""
        print("\n👥 Testing Staff Endpoints...")
        
        return self.run_test(
            "Get All Staff",
            "GET",
            "staff",
            200,
            description="Fetch all laboratory staff members"
        )

    def test_schedule_endpoints(self):
        """Test schedule-related endpoints"""
        print("\n📅 Testing Schedule Endpoints...")
        
        return self.run_test(
            "Get Lab Schedule",
            "GET",
            "schedule",
            200,
            description="Fetch laboratory usage schedule"
        )

    def test_contact_endpoints(self):
        """Test contact form endpoints"""
        print("\n📧 Testing Contact Endpoints...")
        
        # Test contact form submission
        test_contact_data = {
            "name": f"Test User {datetime.now().strftime('%H%M%S')}",
            "email": "test@example.com",
            "message": "This is a test message from automated testing."
        }
        
        success, response = self.run_test(
            "Submit Contact Form",
            "POST",
            "contact",
            200,
            data=test_contact_data,
            description="Test contact form submission"
        )
        
        return success, response

    def test_admin_endpoints(self):
        """Test admin-related endpoints"""
        print("\n🔧 Testing Admin Endpoints...")
        
        # Test get contact submissions
        success, contacts = self.run_test(
            "Get Contact Submissions",
            "GET",
            "admin/contacts",
            200,
            description="Fetch all contact form submissions"
        )
        
        if success and contacts:
            # Test delete contact submission (if any exist)
            if len(contacts) > 0:
                contact_id = contacts[0].get('id')
                if contact_id:
                    self.run_test(
                        "Delete Contact Submission",
                        "DELETE",
                        f"admin/contacts/{contact_id}",
                        200,
                        description=f"Delete contact submission: {contact_id}"
                    )
        
        # Test delete non-existent contact
        self.run_test(
            "Delete Invalid Contact",
            "DELETE",
            "admin/contacts/invalid-id",
            404,
            description="Test error handling for non-existent contact"
        )
        
        return success

    def run_all_tests(self):
        """Run comprehensive API test suite"""
        print("🚀 Starting Medical Physics Laboratory API Tests")
        print(f"   Base URL: {self.base_url}")
        print(f"   API URL: {self.api_url}")
        print("=" * 60)
        
        # Test all endpoints
        self.test_root_endpoint()
        self.test_equipment_endpoints()
        self.test_publications_endpoints()
        self.test_staff_endpoints()
        self.test_schedule_endpoints()
        contact_success, contact_response = self.test_contact_endpoints()
        self.test_admin_endpoints()
        
        # Print summary
        print("\n" + "=" * 60)
        print("📊 TEST SUMMARY")
        print("=" * 60)
        print(f"Tests Run: {self.tests_run}")
        print(f"Tests Passed: {self.tests_passed}")
        print(f"Tests Failed: {self.tests_run - self.tests_passed}")
        print(f"Success Rate: {(self.tests_passed/self.tests_run)*100:.1f}%")
        
        # Print failed tests
        failed_tests = [test for test in self.test_results if not test['success']]
        if failed_tests:
            print(f"\n❌ Failed Tests ({len(failed_tests)}):")
            for test in failed_tests:
                error_msg = test.get('error', f"Status {test.get('actual_status', 'Unknown')}")
                print(f"   • {test['test_name']}: {error_msg}")
        
        return self.tests_passed == self.tests_run

def main():
    """Main test execution"""
    tester = MedicalPhysicsAPITester()
    
    try:
        success = tester.run_all_tests()
        
        # Save detailed results
        with open('/app/test_reports/backend_api_results.json', 'w') as f:
            json.dump({
                'timestamp': datetime.now().isoformat(),
                'total_tests': tester.tests_run,
                'passed_tests': tester.tests_passed,
                'success_rate': (tester.tests_passed/tester.tests_run)*100 if tester.tests_run > 0 else 0,
                'test_results': tester.test_results
            }, f, indent=2)
        
        print(f"\n📄 Detailed results saved to: /app/test_reports/backend_api_results.json")
        
        return 0 if success else 1
        
    except Exception as e:
        print(f"\n💥 Test execution failed: {str(e)}")
        return 1

if __name__ == "__main__":
    sys.exit(main())