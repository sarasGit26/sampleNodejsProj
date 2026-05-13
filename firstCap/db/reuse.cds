namespace com.reuse;

type guid : String(32);// reusalble type across all files within the project

aspect address{// aspect is like a structure
     city : String(32);
     street : String(80);
     house_number : Int16;
     name : String(80);
}