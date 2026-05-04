service HelloService {
    function hello(name: String) returns String;
    action helloMoon(timestamp: String) returns String;
    action weather(location: String) returns String;
    function quote() returns String;
}
