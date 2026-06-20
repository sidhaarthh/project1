var app = angular.module("studentApp", ["ngRoute"]);

var students = [
    {
        name: "KRISHNAN",
        course: "BCA"
    },
    {
        name: "ARUN",
        course: "MCA"
    }
];

app.config(["$routeProvider", function ($routeProvider) {

    $routeProvider

    .when("/", {
        templateUrl: "views/home.html"
    })

    .when("/add", {
        templateUrl: "views/add.html",
        controller: "AddController"
    })

    .when("/students", {
        templateUrl: "views/students.html",
        controller: "StudentController"
    })

    .otherwise({
        redirectTo: "/"
    });

}]);

app.controller("AddController", ["$scope", function ($scope) {

    $scope.newStudent = {
        name: "",
        course: ""
    };

    $scope.addStudent = function () {

        if (!$scope.newStudent.name || !$scope.newStudent.course) {
            alert("Please fill all fields");
            return;
        }

        students.push({
            name: $scope.newStudent.name,
            course: $scope.newStudent.course
        });

        $scope.newStudent = {
            name: "",
            course: ""
        };

        alert("Student Added Successfully");
    };

}]);

app.controller("StudentController", ["$scope", function ($scope) {

    $scope.students = students;

    $scope.deleteStudent = function (index) {
        $scope.students.splice(index, 1);
    };

}]);