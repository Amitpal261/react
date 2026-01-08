// #include <iostream>
// using namespace std;

// class Teacher {
//     public:

//     int setSalary(double newSalry){
//         salary= newSalry;
//     };

//     double getSalary(){
//         cout<<salary<<endl;
//     }

//     public:
//     string name;
//     string dept;
//     double salary;

// };

// int main() {
//     Teacher t1;
//     t1.name = "amit";
//     t1.salary = 25000;
//     t1.setSalary(2000);
//     cout<<t1.salary<< endl;

// };

#include<iostream>
using namespace std;

// class students{
//     public:
//     string name;
//     int roll_number;

//     students(string name , double roll_number){
//         this->name = name;
//         this->roll_number = roll_number;
//     }

//     void getInfo(){
//         cout<< "name :"<< name<< endl;
//         cout<< "roll number :"<< roll_number<< endl;
//     };

// };

// int main(){
//     students s2("amit", 23);
//     s2.getInfo();
// };

// #include <iostream>
// using namespace std;

// class A {
// private:
//     int x;

// public:
//     A(int a) : x(a) {}   // constructor initialization
//     friend int sum(A obj);  // friend function
// };

// int sum(A obj) {
//     return obj.x;
// }

// int main() {
//     A obj(10);
//     cout << "Sum: " << sum(obj);
//     return 0;
// }

// //THIS IS CALL BY REFERENCE AND CALL BY VALUE WITHOUT HELP OF POINTER-------
// int sum ( int &a , int b){
//     return a+b;
// }
// int main(){
//     int x = 50;
//     int y = 40;
//     cout<<sum(x,y);
// };

// //THIS IS CALL BY REFERENCE AND CALL BY VALUE WITH HELP OF POINTER~~~~~~
// int sum ( int *a , int b){
//     return *a+b;
// }
// int main(){
//     int x = 50;
//     int y = 40;
//     cout<<sum(&x,y);
// };

// class vehicle {
//     public:
//     void speed(){
//         cout<<"all vehicle have high speed expext bicycle ";
//     };

// };

// class cycle : public vehicle{
//     public:
//     void speed(){
//         cout<<"my speed is slow";
//     };
// };

// int main(){
//     cycle A;
//     A.speed();
// };

// #include<iostream>
// using namespace std;

// class teacher{
// private:
// double salary;

// public:
// string name; // atribute / member data
// string subject;
// // constructor 

// // method / member function
// void setSalary(int s){
// salary = s;
//  };

//  double getSalary(){
//     cout<<"your change salary is :"<< salary;
//  }
//  };


// int main(){
// teacher t1;
// t1.name = "kuanl";
// t1.subject ="math";
// t1.setSalary(30000);
// t1.getSalary();
// cout<< t1.subject;

// };


// 


// #include <iostream>
// using namespace std;

// class Base {
// public:
//      virtual void show() {    // virtual function
//         cout << "Base class" << endl;
//     }
// };

// class Derived : public Base {
// public:
//     void show() {
//         cout << "Derived class" << endl;
//     }
// };
// class Derived2  : public Derived {
// public:
//     void show() {
//         cout << "Derived 2 class" << endl;
//     }
// };

// int main() {
//    Base* ptr;
//    Derived2 d;
//    ptr = &d;
//    ptr->show();
//      // Calls Derived’s show() → runtime polymorphism
// }



// #include <iostream>
// using namespace std;

// class Number {
// public:
//     int value;

//     // Overloading * operator
//     Number operator*(Number n) {
//         Number temp;
//         temp.value = value * n.value;
//         return temp;
//     }
// };

// int main() {
//     Number a, b, c;

//     a.value = 5;
//     b.value = 4;

//   // calls operator*

//     cout << c.value;  // Output: 20
// }

// #include <iostream>
// using namespace std;

// int divide(int A, int B){
//     if(B==0) throw "your are don't know math rule ";
//     return A/B;
// };

// int main (){
//     try {
//         cout<<divide(20,10)<<endl;
//         cout<<divide(20,0)<<endl;
//     } catch(const char* msg){
//         cout<<"ERROR :"<< msg;
//     }
// return 0;
// };


// int *p = new int;// allocate single unit memory
// *p = 10; 
// delete p; // deallocate memory

// int *arr = new int[5];  // allocate memory
// *arr = [1,1,2,2,3];
// delete [] arr; // deallocate memory




// int divide(int a, int b) {
//     if (b == 0) throw 42343,23332;
//     return a / b;
// }

// int main() {
//     try {
//         cout << divide(10, 2) << endl; // OK
//         cout << divide(5, 0) << endl;  // throws
//     } catch (const int msg) {
//         cout << "Error: " << msg << endl;
//     }
//     return 0;
// }

// class Box {
// private:
//     int width;

// public:
//     friend void show(Box b);   // friend function
// };

// void show(Box b) {
//     cout << b.width;    // can access private data
// }

// int main(){
//     Box b(29);
//     show(b);

// }

#include <iostream>
using namespace std;

class Box {
private:
    int width;

public:
    // Constructor to set width value
    Box(int w) {
        width = w;
    }

    // Friend function declaration
    friend void show(Box b);
};

// Friend function definition
void show(Box b) {
    // Can access private data
    cout << "Width of the box: " << b.width << endl;
}

int main() {
    Box b1(50);   // Create object with width = 50

    show(b1);     // Call friend function

    return 0;
}
