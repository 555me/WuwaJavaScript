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
    static Debug(e, ...t)
    {
        Log_1.Log.CheckDebug() && Log_1.Log.Debug("Guide", 95, e, ...t)
    }
    static Error(e, ...t)
    {
        Log_1.Log.CheckError() && Log_1.Log.Error("Guide", 95, e, ...t)
    }
    static CheckIsTestGroup(e)
    {
        return Macro_1.NOT_SHIPPING_ENVIRONMENT && e === TEST_GROUP_ID
    }
    static CheckIsTestStep(e)
    {
        return Macro_1.NOT_SHIPPING_ENVIRONMENT && e === TEST_STEP_ID
    }
    static CheckIsGmTest(e)
    {
        return Macro_1.NOT_SHIPPING_ENVIRONMENT && e.ExtraParam?.[0] === GM_TEST_PARAM
    }
    static TestGuideFocus(e)
    {
        if (!Macro_1.NOT_SHIPPING_ENVIRONMENT) return !1;
        var t = e[0];
        if (void 0 === t) return !1;
        var r = e[1];
        if (void 0 === r) return !1;
        switch (this.GuideTestParams.Clear(); this.GuideTestParams.ViewName = t, Number(r))
        {
            case 0:
                var s = e[2];
                if (void 0 === s) return !1;
                this.GuideTestParams.HookName = s;
                s = e[3];
                void 0 !== s && (this.GuideTestParams.HookNameForShow = s);
                break;
            case 1:
                s = e[2];
                if (void 0 === s) return !1;
                this.GuideTestParams.MarkName = s;
                s = e[3];
                void 0 !== s && (this.GuideTestParams.MarkNameForShow = s);
                break;
            case 2:
                s = e.slice(2);
                this.GuideTestParams.ExtraParams = s
        }
        return ControllerHolder_1.ControllerHolder.GuideController.TryStartGuide(TEST_GROUP_ID), !0
    }
}(exports.GuideTestUtil = GuideTestUtil).GuideTestParams = new GuideTestParam;
//# sourceMappingURL=GuideTestUtil.js.map
