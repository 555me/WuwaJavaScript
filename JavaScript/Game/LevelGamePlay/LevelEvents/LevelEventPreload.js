"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.LevelEventPreload = void 0;
const Log_1 = require("../../../Core/Common/Log"),
    PhantomFormationById_1 = require("../../../Core/Define/ConfigQuery/PhantomFormationById"),
    EventDefine_1 = require("../../Common/Event/EventDefine"),
    EventSystem_1 = require("../../Common/Event/EventSystem"),
    ControllerHolder_1 = require("../../Manager/ControllerHolder"),
    ModelManager_1 = require("../../Manager/ModelManager"),
    WaitEntityTask_1 = require("../../World/Define/WaitEntityTask"),
    LevelGeneralBase_1 = require("../LevelGeneralBase"),
    WAITE_ENTITY_PRELOAD_TIME = 6e4;
class LevelEventPreload extends LevelGeneralBase_1.LevelEventBase {
    ExecuteInGm(e, o) {
        this.FinishExecute(!0)
    }
    ExecuteNew(e, o) {
        var r;
        "PreloadFlows" === e.PreloadObjectType.Type ? (r = e.PreloadObjectType.FlowData, ControllerHolder_1
            .ControllerHolder.PreloadControllerNew.PreloadPlot(r.FlowListName, r.FlowId, r.StateId), this
            .FinishExecute(!0)) : "PreloadMp4s" === e.PreloadObjectType.Type ? (!(r = e.PreloadObjectType
            .Mp4s) || r.length < 1 ? Log_1.Log.CheckInfo() && Log_1.Log.Info("Event", 45,
            "[VideoBp] Mp4数组异常") : (ControllerHolder_1.ControllerHolder.VideoBpController.PreloadMp4s(
            r), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.AddGuaranteeAction,
                "LevelEventPreload", o, {
                    Name: "Preload",
                    Params: {
                        Mp4Names: r
                    }
                }, !0)), this.FinishExecute(!0)) : ("PreloadPhantomCharacterForSkill" !== e
            .PreloadObjectType.Type && "PreloadTrialCharacterForSkill" !== e.PreloadObjectType.Type || this
            .ZE1(e), "PreloadLinkResource" === e.PreloadObjectType.Type && this.yLd(e))
    }
    ZE1(e) {
        var e = e.PreloadObjectType,
            o = e.Type,
            r = [];
        if ("PreloadTrialCharacterForSkill" === o)
            for (const l of e.CharacterGroupNew) r.push(l.CharacterId);
        else if ("PreloadPhantomCharacterForSkill" === o) {
            o = e.Id, e = PhantomFormationById_1.configPhantomFormationById.GetConfig(o);
            if (e)
                for (const n of e.Roles) r.push(n)
        }
        var t = [];
        for (const i of r) {
            var a = ModelManager_1.ModelManager.SceneTeamModel.GetPreloadEntityData(i);
            a && t.push(a[0])
        }
        t.length <= 0 ? (Log_1.Log.CheckInfo() && Log_1.Log.Info("Event", 48, "[PreloadRole] 无预加载实体", [
            "RoleIdList", r
        ]), this.FinishExecute(!0)) : (Log_1.Log.CheckInfo() && Log_1.Log.Info("Event", 48,
                "[PreloadRole] 开始等待实体加载", ["CreatureDataIdList", t]), WaitEntityTask_1.WaitEntityTask
            .Create("LevelEventPreloadRole.ExecuteNew", t, e => {
                Log_1.Log.CheckInfo() && Log_1.Log.Info("Event", 48, "[PreloadRole] 实体加载结束", ["Result",
                    e
                ]), this.FinishExecute(!0)
            }, WAITE_ENTITY_PRELOAD_TIME))
    }
    yLd(e) {
        const o = e.PreloadObjectType;
        ControllerHolder_1.ControllerHolder.BattleLinkController.PreloadRes(o.LinkResourceId)
            .then(() => {
                Log_1.Log.CheckInfo() && Log_1.Log.Info("Event", 67, "[PreloadLinkRes]资源预加载完成", [
                    "LinkResourceId", o.LinkResourceId
                ])
            })
            .catch(() => {
                Log_1.Log.CheckInfo() && Log_1.Log.Info("Event", 67, "[PreloadLinkRes]资源预加载失败", [
                    "LinkResourceId", o.LinkResourceId
                ])
            })
            .finally(() => {
                this.FinishExecute(!0)
            })
    }
}
exports.LevelEventPreload = LevelEventPreload;
//# sourceMappingURL=LevelEventPreload.js.map
