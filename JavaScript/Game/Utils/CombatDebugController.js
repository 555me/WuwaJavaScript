"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.CombatDebugController = void 0;
const Info_1 = require("../../Core/Common/Info"),
    Log_1 = require("../../Core/Common/Log"),
    Time_1 = require("../../Core/Common/Time"),
    EntitySystem_1 = require("../../Core/Entity/EntitySystem"),
    ControllerBase_1 = require("../../Core/Framework/ControllerBase"),
    Macro_1 = require("../../Core/Preprocessor/Macro"),
    MathUtils_1 = require("../../Core/Utils/MathUtils"),
    ThinkDataLaunchReporter_1 = require("../../Launcher/ThinkDataReport/ThinkDataLaunchReporter"),
    ConfigManager_1 = require("../Manager/ConfigManager"),
    CharacterAttributeTypes_1 = require("../NewWorld/Character/Common/Component/Abilities/CharacterAttributeTypes"),
    CombatDebugHelper_1 = require("./CombatDebug/CombatDebugHelper"),
    CombatLog_1 = require("./CombatLog"),
    game = {},
    REFRESH_SERVER_INFO_PERIOD = 300;
class CombatDebugController extends ControllerBase_1.ControllerBase {
    static CombatInfoMessage(e, t, o) {
        CombatLog_1.CombatLog.DebugCombatInfo.has(e) && this.lgr.get(t) && (o ? (o =
            `[Message][${e}][${t}][EntityId:${MathUtils_1.MathUtils.LongToBigInt(o.F4n)}][PlayerId:${MathUtils_1.MathUtils.LongToNumber(o.Y8n)}]`,
            Log_1.Log.CheckInfo() && Log_1.Log.Info("CombatInfo", 14, o)) : (o =
            `[Message][${e}][${t}]`, Log_1.Log.CheckInfo() && Log_1.Log.Info("CombatInfo", 14, o)))
    }
    static CombatContextInfoMessage(e, t, o) {
        CombatLog_1.CombatLog.DebugCombatInfo.has("Message") && this.lgr.get(t) && (o = o.K8n) && (e =
            `[Message][${e}][${t}][EntityId:${MathUtils_1.MathUtils.LongToBigInt(o.F4n)}][PlayerId:${MathUtils_1.MathUtils.LongToNumber(o.Y8n)}][MessageId:${MathUtils_1.MathUtils.LongToBigInt(o.$8n)}][PreMessageId:${MathUtils_1.MathUtils.LongToBigInt(o.X8n)}]`,
            Log_1.Log.CheckInfo()) && Log_1.Log.Info("CombatInfo", 50, e)
    }
    static FilterCmd(e) {
        return CombatDebugController.ScriptHelper.Init(), CombatDebugController.ScriptHelper.FilterCmd(e)
    }
    static EvalScript(script) {
        const filteredScript = CombatDebugController.FilterCmd(script);
        try {
            const preProcess = `
            const ModelManager = require('../Manager/ModelManager')?.ModelManager;
            const ControllerHolder = require('../Manager/ControllerHolder')?.ControllerHolder;
            const UiManager = require('../Ui/UiManager')?.UiManager;
            const LocalStorage = require('../Common/LocalStorage')?.LocalStorage;
            const ELocalStoragePlayerKey = require('../Common/LocalStorageDefine')?.ELocalStoragePlayerKey;
            const ELocalStorageGlobalKey = require('../Common/LocalStorageDefine')?.ELocalStorageGlobalKey;
            const EntitySystem = require('../../Core/Entity/EntitySystem')?.EntitySystem;
            const EventSystem = require('../Common/Event/EventSystem')?.EventSystem;
            const EEventName = require('../Common/Event/EventDefine')?.EEventName;
            const isComponentInstance = require("../../Core/Entity/RegisterComponent").isComponentInstance
            const UE = require('ue');
            const CombatScriptHelper = this.ScriptHelper;
            const Log = require('../../Core/Common/Log')?.Log;
            const {ELogAuthor, ELogModule} = require('../../Core/Define/LogDefine') ?? {};
            const TimerSystem = require('../../Core/Timer/TimerSystem')?.TimerSystem;
            const FormationAttributeController = require("../Module/Abilities/FormationAttributeController").FormationAttributeController;
            
`,
                ret = (game, Log_1.Log.CheckInfo() && Log_1.Log.Info("Character", 19, "脚本执行...", ["代码",
                    filteredScript
                ]), String(eval(preProcess + filteredScript)));
            return Log_1.Log.CheckInfo() && Log_1.Log.Info("Character", 19, "脚本执行执行完成", ["返回值", ret]), ret
        } catch (error) {
            return error instanceof Error ? (Log_1.Log.CheckError() && Log_1.Log.ErrorWithStack("Editor", 19,
                "脚本执行异常", error, ["err", error.name], ["msg", error.message]), `${error.name}:${error.message}
` + error.stack) : (Log_1.Log.CheckError() && Log_1.Log.Error("LocalStorage", 19, "脚本执行异常", ["error", error]), String(
                error))
        }
    }
    static DataReport(e, t) {
        ThinkDataLaunchReporter_1.ENABLE_THINKING_ANALYTICS && Info_1.Info.IsBuildDevelopmentOrDebug &&
            ThinkDataLaunchReporter_1.ThinkDataLaunchReporter.Report(e, t)
    }
    static ir1() {
        var e;
        this.DebugEntityId && (e = EntitySystem_1.EntitySystem.Get(this.DebugEntityId)
                ?.GetComponent(206)) && (e.GetFormationBuffComp()
                ?.Entity.GetComponent(24))
            ?.ServerDebugInfoRequest()
    }
    static RefreshServerDebugInfo() {
        var e;
        !this.DebugEntityId || !(e = EntitySystem_1.EntitySystem.Get(this.DebugEntityId)
            ?.GetComponent(24)) || Time_1.Time.Now - this.c4t < REFRESH_SERVER_INFO_PERIOD || (this.c4t =
            Time_1.Time.Now, e?.ServerDebugInfoRequest(), CombatDebugController.ir1())
    }
}
exports.CombatDebugController = CombatDebugController, CombatDebugController.DebugEntityId = 0, CombatDebugController
    .ScriptHelper = new CombatDebugHelper_1.CombatScriptHelper, CombatDebugController.lgr = new Map([
        ["P3n", !0],
        ["B3n", !0],
        ["w3n", !0],
        ["b3n", !0],
        ["q3n", !0],
        ["k3n", !0],
        ["F3n", !0],
        ["O3n", !0],
        ["N3n", !0],
        ["J3n", !0],
        ["G3n", !0],
        ["TFn", !0],
        ["LFn", !0],
        ["DFn", !0],
        ["AFn", !0],
        ["UFn", !0],
        ["wFn", !0],
        ["GFn", !0],
        ["PFn", !0],
        ["BFn", !0],
        ["QFn", !0],
        ["RFn", !0],
        ["kFn", !0],
        ["qFn", !0],
        ["R3n", !0],
        ["Q3n", !0],
        ["X3n", !0],
        ["x3n", !0],
        ["HFn", !0]
    ]), CombatDebugController.c4t = 0, CombatDebugController.yeh = new Map;
//# sourceMappingURL=CombatDebugController.js.map
