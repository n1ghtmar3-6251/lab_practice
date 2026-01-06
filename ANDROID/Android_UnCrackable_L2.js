Java.perform(function (){

    var b = Java.use("sg.vantagepoint.a.b");
    b["a"].implementation = function () {
        let ret1 = this["a"]();
        return false;
    };
    
    var CodeCheck = Java.use("sg.vantagepoint.uncrackable2.CodeCheck");
    CodeCheck["a"].implementation = function (str) {
        let result = this["a"](str);
        return true;
    };
    
});
