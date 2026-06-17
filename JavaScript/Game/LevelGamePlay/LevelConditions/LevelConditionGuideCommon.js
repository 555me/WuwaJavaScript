"use strict";
Object.defineProperty(exports, "__esModule", {
        value: !0
    }), exports.LevelConditionCheckUiItemShow = exports.LevelConditionCheckClientQuestNodeStatus = exports
    .LevelConditionOnNewViewCovered = void 0;
const UE = require("ue"),
    Log_1 = require("../../../Core/Common/Log"),
    Protocol_1 = require("../../../Core/Define/Net/Protocol"),
    ModelManager_1 = require("../../Manager/ModelManager"),
    UiManager_1 = require("../../Ui/UiManager"),
    LevelGeneralBase_1 = require("../LevelGeneralBase");
class LevelConditionOnNewViewCovered extends LevelGeneralBase_1.LevelConditionBase {
        Check(e, o, ...i) {
            var e = e.LimitParams.get("FocusView"),
                [i] = i;
            return Log_1.Log.CheckDebug() && Log_1.Log.Debug("Guide", 74, "LevelConditionOnNewViewCovered", ["聚焦界面",
                e
            ], ["新界面", i]), e !== i && !LevelConditionOnNewViewCovered.L9s.has(i)
        }
    }(exports.LevelConditionOnNewViewCovered = LevelConditionOnNewViewCovered)
    .L9s = new Set(["GuideFocusView", "GuideTipsView", "GuideTutorialView", "GuideTutorialPopView",
        "GuideTutorialTipsView", "NetWorkMaskView"
    ]);
class LevelConditionCheckClientQuestNodeStatus extends LevelGeneralBase_1.LevelConditionBase {
    Check(e, o) {
        if (0 === e.LimitParams.size) return Log_1.Log.CheckError() && Log_1.Log.Error("LevelCondition", 16,
            "配置错误！条件的参数不应该为空", ["inConditionInfo.Id", e.Id]), !1;
        var i = Number(e.LimitParams.get("任务Id")),
            n = Number(e.LimitParams.get("步骤Id")),
            r = Number(e.LimitParams.get("状态")),
            t = e.LimitParamsOpe.get("状态") ?? "";
        if (isNaN(i) || isNaN(r) || isNaN(n)) return Log_1.Log.CheckError() && Log_1.Log.Error("LevelCondition",
            16, "配置错误！条件的参数不合法", ["inConditionInfo.Id", e.Id]), !1;
        let a = 0;
        e = ModelManager_1.ModelManager.QuestNewModel.GetQuest(i);
        if (e) {
            e = e.GetNode(n);
            if (!e) return !1;
            a = e.Status
        } else {
            n = ModelManager_1.ModelManager.QuestNewModel.GetQuestState(i);
            a = 3 === n ? Protocol_1.Aki.Protocol.BNs.Proto_CompletedSuccess : Protocol_1.Aki.Protocol.BNs
                .Proto_NotActive
        }
        switch (t) {
            case "":
                return r === a;
            case "<":
                return r < a;
            case "<=":
                return r <= a;
            case ">":
                return r > a;
            case ">=":
                return r >= a;
            case "!=":
                return r !== a;
            default:
                return !1
        }
    }
}
exports.LevelConditionCheckClientQuestNodeStatus = LevelConditionCheckClientQuestNodeStatus;
class LevelConditionCheckUiItemShow extends LevelGeneralBase_1.LevelConditionBase {
    Check(e, o) {
        var i = e.LimitParams.get("ViewName"),
            n = e.LimitParams.get("MarkName");
        return i && n ? !(!(i = UiManager_1.UiManager.GetViewByName(i)) || !i.IsShowOrShowing) && ((i = i
                .GetRootActor()
                ?.GetComponentByClass(UE.UIGuideMarkComponent.StaticClass())) ? (i = i.Children.Get(n)) ? !!
            (i = i.GetUIItem()) && i.IsUIActiveInHierarchy() : (Log_1.Log.CheckInfo() && Log_1.Log.Info(
                    "LevelCondition", 74, "LevelConditionCheckUiItemShow: 没有找到对应的引导标记", ["MarkName", n]), !
                1) : (Log_1.Log.CheckInfo() && Log_1.Log.Info("Guide", 74,
                "LevelConditionCheckUiItemShow: 没有挂载UIGuideMarkComponent组件"), !1)) : (Log_1.Log
        .CheckError() && Log_1.Log.Error("LevelCondition", 74, "LevelConditionCheckUiItemShow: 配置错误，参数不能为空",
                ["inConditionInfo.Id", e.Id]), !1)
    }
}
exports.LevelConditionCheckUiItemShow = LevelConditionCheckUiItemShow;
//# sourceMappingURL=LevelConditionGuideCommon.js.map
