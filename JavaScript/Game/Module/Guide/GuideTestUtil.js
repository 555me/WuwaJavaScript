"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.GuideTestUtil = exports.GuideTestParam = void 0;
const Log_1 = require("../../../Core/Common/Log");
Macro_1 = require("../../../Core/Preprocessor/Macro");
ControllerHolder_1 = require("../../Manager/ControllerHolder");
TEST_GROUP_ID = 90036;
TEST_STEP_ID = 1090028005;
GM_TEST_PARAM = "GuideTestFocus";
class GuideTestParam
{
    constructor()
    {
        this.ViewName = "";
        this.HookName = "";
        this.HookNameForShow = "";
        this.MarkName = "";
        this.MarkNameForShow = "";
        this.ExtraParams = []
    }
    Clear()
    {
        this.ViewName = "";
        this.HookName = "";
        this.HookNameForShow = "";
        this.MarkName = "";
        this.MarkNameForShow = "";
        this.ExtraParams.length = 0
    }
}
exports.GuideTestParam = GuideTestParam;
class GuideTestUtil
{
    static Debug(t, ...e)
    {
        Log_1.Log.CheckDebug() && Log_1.Log.Debug("Guide", 96, t, ...e)
    }
    static Error(t, ...e)
    {
        Log_1.Log.CheckError() && Log_1.Log.Error("Guide", 96, t, ...e)
    }
    static CheckIsTestGroup(t)
    {
        return Macro_1.NOT_SHIPPING_ENVIRONMENT && t === TEST_GROUP_ID
    }
    static CheckIsTestStep(t)
    {
        return Macro_1.NOT_SHIPPING_ENVIRONMENT && t === TEST_STEP_ID
    }
    static GetGuideFocusTargetViewName(t, e)
    {
        return this.CheckIsTestStep(e) && this.GuideTestParams && "" !== this.GuideTestParams.ViewName ? this.GuideTestParams.ViewName : t
    }
    static CheckIsGmTest(t)
    {
        return Macro_1.NOT_SHIPPING_ENVIRONMENT && t.ExtraParam?.[0] === GM_TEST_PARAM
    }
    static TestGuideFocus(t)
    {
        if (!Macro_1.NOT_SHIPPING_ENVIRONMENT) return !1;
        var e = t[0];
        if (void 0 === e) return !1;
        var r = t[1];
        if (void 0 === r) return !1;
        switch (this.GuideTestParams.Clear(); this.GuideTestParams.ViewName = e, Number(r))
        {
            case 0:
                var s = t[2];
                if (void 0 === s) return !1;
                this.GuideTestParams.HookName = s;
                s = t[3];
                void 0 !== s && (this.GuideTestParams.HookNameForShow = s);
                break;
            case 1:
                s = t[2];
                if (void 0 === s) return !1;
                this.GuideTestParams.MarkName = s;
                s = t[3];
                void 0 !== s && (this.GuideTestParams.MarkNameForShow = s);
                break;
            case 2:
                s = t.slice(2);
                this.GuideTestParams.ExtraParams = s
        }
        return ControllerHolder_1.ControllerHolder.GuideController.TryStartGuide(TEST_GROUP_ID), !0
    }
}(exports.GuideTestUtil = GuideTestUtil).GuideTestParams = new GuideTestParam;
//# sourceMappingURL=GuideTestUtil.js.map
