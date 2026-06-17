"use strict";
var TestData_1, __decorate = this && this.__decorate || function (t, e, a, r) {
    var o, i = arguments.length,
        n = i < 3 ? e : null === r ? r = Object.getOwnPropertyDescriptor(e, a) : r;
    if ("object" == typeof Reflect && "function" == typeof Reflect.decorate) n = Reflect.decorate(t, e, a, r);
    else
        for (var s = t.length - 1; 0 <= s; s--)(o = t[s]) && (n = (i < 3 ? o(n) : 3 < i ? o(e, a, n) : o(e, a)) ||
            n);
    return 3 < i && n && Object.defineProperty(e, a, n), n
};
Object.defineProperty(exports, "__esModule", {
        value: !0
    }), exports.TestData = exports.TestDataSingle = exports.CSharpProperty = exports.CSharpStaticField = exports
    .CSharpField = exports.CSharpDataUid = exports.CSharpDataSingletonProxy = exports.CSharpDataProxy = void 0;
const cpp_1 = require("cpp"),
    Log_1 = require("../Common/Log");

function InternalLog(t, ...e) {
    Log_1.Log.CheckInfo() && Log_1.Log.Info("Core", 24, t, ...e)
}
const csharpDataRegistry = new FinalizationRegistry(t => {
    InternalLog("[CSharpDataStore]C#数据对应的Js对象被回收，释放GCHandle: " + t), cpp_1.CSharpDataProxyInternal.FreeGCHandle(
        t)
});

function BindCSharpData(t, e, a, r, o, i) {
    cpp_1.CSharpDataProxyInternal.SetCSharpDataAssociate(t, e, a, r, o, i, !0);
    var n = t.__BackingField_CSharpDataGCHandle,
        e = (void 0 !== n && (InternalLog("[CSharpDataStore]C#数据对象绑定成功，申请GCHandle: " + n), csharpDataRegistry.register(
            t, n)), Object.getPrototypeOf(t));
    if (void 0 !== e.__BackingField_CSharpFieldNamesArray)
        for (const c of e.__BackingField_CSharpFieldNamesArray) {
            t.__BackingField_CSharpDataGCHandle = 0;
            var s = t[c];
            t.__BackingField_CSharpDataGCHandle = n, t[c] = s
        }
}

function CSharpDataProxy(o, i, n = !0) {
    return function (t) {
        function e(...t) {
            var e, t = new a(...t);
            return cpp_1.CSharpDataProxyInternal.HasCSharpEnvironmentInitialized() && (t
                .__BackingField_HasConstructor = !0, void 0 !== t.__BackingField_CSharpDataGCHandle ? Log_1.Log
                .CheckError() && Log_1.Log.Error("Core", 24, "[CSharpDataStore]构造函数走完前不应该触发BindCSharp") :
                void 0 !== (e = t.__BackingField_BindCSharpDataUid) && BindCSharpData(t, e, o, i, n, !1)), t
        }
        const a = t,
            r = (e.prototype = a.prototype, e.prototype.__BackingField_Namespace = o, e.prototype
                .__BackingField_ClassName = i, e.prototype.__BackingField_bGameImage = n, {});
        return Object.getOwnPropertyNames(a)
            .forEach(t => {
                var e;
                ["prototype"].includes(t) || ((e = Object.getOwnPropertyDescriptor(a, t)) && (e.get || e.set) ?
                    r[t] = e : r[t] = {})
            }), Object.keys(r)
            .forEach(t => {
                Object.defineProperty(e, t, r[t])
            }), e
    }
}

function CSharpDataSingletonProxy(o, i, n = !0) {
    return function (t) {
        function e(...t) {
            return t = new a(...t), cpp_1.CSharpDataProxyInternal.HasCSharpEnvironmentInitialized() && (t
                    .__BackingField_HasConstructor = !0, void 0 !== t.__BackingField_CSharpDataGCHandle ? Log_1.Log
                    .CheckError() && Log_1.Log.Error("Core", 24,
                        "[CSharpDataStore::Singleton]构造函数走完前不应该触发BindCSharp") : BindCSharpData(t, 0, o, i, n, !0)),
                t
        }
        const a = t,
            r = (e.prototype = a.prototype, e.prototype.__BackingField_Namespace = o, e.prototype
                .__BackingField_ClassName = i, e.prototype.__BackingField_bGameImage = n, {});
        return Object.getOwnPropertyNames(a)
            .forEach(t => {
                var e;
                ["prototype"].includes(t) || ((e = Object.getOwnPropertyDescriptor(a, t)) && (e.get || e.set) ?
                    r[t] = e : r[t] = {})
            }), Object.keys(r)
            .forEach(t => {
                Object.defineProperty(e, t, r[t])
            }), e
    }
}

function CSharpDataUid(r = void 0) {
    return function (e, a) {
        Object.defineProperty(e, a, {
            get: function () {
                return void 0 === this.__BackingField_LocalValues ? r : this.__BackingField_LocalValues[
                    a]
            },
            set: function (t) {
                void 0 === this.__BackingField_LocalValues && (this.__BackingField_LocalValues = {}),
                    this.__BackingField_LocalValues[a] = t, !0 !== this.__BackingField_HasConstructor ?
                    t !== r && (this.__BackingField_BindCSharpDataUid = t) : this
                    .__BackingField_CSharpDataGCHandle ? Log_1.Log.CheckError() && Log_1.Log.Error(
                        "Core", 24, "[CSharpDataStore]CSharpDataUid只能被赋值一次", ["OldUid", this
                            .__BackingField_LocalValues[a]
                        ], ["NewUid", t]) : BindCSharpData(this, t, e.__BackingField_Namespace, e
                        .__BackingField_ClassName, e.__BackingField_bGameImage, !1)
            },
            enumerable: !0,
            configurable: !0
        })
    }
}

function CSharpField(a = "", r = void 0) {
    return function (t, e) {
        "" === a && (a = e);
        t.__BackingField_CSharpFieldNamesArray || (t.__BackingField_CSharpFieldNamesArray = []), t
            .__BackingField_CSharpFieldNamesArray.push(e), Object.defineProperty(t, e, {
                get: function () {
                    return this.__BackingField_CSharpDataGCHandle ? cpp_1.CSharpDataProxyInternal.GetField(
                            this, a) : void 0 === this.__BackingField_LocalValues ? r : this
                        .__BackingField_LocalValues[e]
                },
                set: function (t) {
                    this.__BackingField_CSharpDataGCHandle ? cpp_1.CSharpDataProxyInternal.SetField(this, a,
                        t) : (void 0 === this.__BackingField_LocalValues && (this
                        .__BackingField_LocalValues = {}), this.__BackingField_LocalValues[e] = t)
                },
                enumerable: !0,
                configurable: !0
            })
    }
}

function CSharpStaticField(i = "") {
    return function (o, t) {
        "" === i && (i = t);
        Object.defineProperty(o, t, {
            get: function () {
                var t = o.prototype.__BackingField_Namespace ?? "",
                    e = o.prototype.__BackingField_ClassName ?? "",
                    a = o.prototype.__BackingField_bGameImage ?? !0;
                return cpp_1.CSharpDataProxyInternal.GetStaticField(a, t, e, i)
            },
            set: function (t) {
                var e = o.prototype.__BackingField_Namespace ?? "",
                    a = o.prototype.__BackingField_ClassName ?? "",
                    r = o.prototype.__BackingField_bGameImage ?? !0;
                cpp_1.CSharpDataProxyInternal.SetStaticField(r, e, a, i, t)
            },
            enumerable: !0,
            configurable: !0
        })
    }
}

function CSharpProperty(i) {
    return function (t, e, a) {
        const r = a.get,
            o = a.set;
        r && (a.get = function () {
            return InternalLog(i + ": 获取属性 " + e), r.apply(this)
        }), o && (a.set = function (t) {
            InternalLog(i + `: 设置属性 ${e} 为 ` + t), o.apply(this, [t])
        })
    }
}
exports.CSharpDataProxy = CSharpDataProxy, exports.CSharpDataSingletonProxy = CSharpDataSingletonProxy, exports
    .CSharpDataUid = CSharpDataUid, exports.CSharpField = CSharpField, exports.CSharpStaticField = CSharpStaticField,
    exports.CSharpProperty = CSharpProperty;
let TestDataSingle = class TestDataSingle {
        constructor() {
            this.testDouble = 111111111.22222, this.testDouble1 = 222222222.22222
        }
    },
    TestData = (__decorate([CSharpField("TestDoubleField")], TestDataSingle.prototype, "testDouble", void 0),
        __decorate([CSharpField("TestDoubleField1")], TestDataSingle.prototype, "testDouble1", void 0), TestDataSingle =
        __decorate([CSharpDataSingletonProxy("UnrealEngine.PuertsProxy.CrossDataCenter", "TestDataSingle", !1)],
            TestDataSingle), exports.TestDataSingle = TestDataSingle, TestData_1 = class TestData {
            constructor(t, e) {
                this.inTestString = t, this.inTestInt = e, this.uid = 0, this.testBool = !1, this.testInt = 0, this
                    .$Nf = "", this.testString = t, this.testInt = e, this.testBool = !0, this.uid = 11e3
            }
            get testString() {
                return "123456"
            }
            set testString(t) {
                this.$Nf = t
            }
            LogInfo() {
                return `${this.$Nf} - ${this.testInt} - ` + this.testBool
            }
            static Test() {
                InternalLog(new TestData_1("WLJ", 2077)
                    .LogInfo())
            }
        });
TestData.testStatic = 0, __decorate([CSharpDataUid()], TestData.prototype, "uid", void 0), __decorate([CSharpField(
        "TestBoolField")], TestData.prototype, "testBool", void 0), __decorate([CSharpField("TestIntField")], TestData
        .prototype, "testInt", void 0), __decorate([CSharpProperty("TestStringProperty")], TestData.prototype,
        "testString", null), __decorate([CSharpStaticField("TestStaticField")], TestData, "testStatic", void 0),
    TestData = TestData_1 = __decorate([CSharpDataProxy("UnrealEngine.PuertsProxy.CrossDataCenter", "TestData", !1)],
        TestData), exports.TestData = TestData;
//# sourceMappingURL=Descriptors.js.map
