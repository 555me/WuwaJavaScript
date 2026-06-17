"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.LevelFlowPreload = void 0;
const Log_1 = require("../../../Core/Common/Log"),
    PhantomFormationById_1 = require("../../../Core/Define/ConfigQuery/PhantomFormationById"),
    EventDefine_1 = require("../../Common/Event/EventDefine"),
    EventSystem_1 = require("../../Common/Event/EventSystem"),
    ControllerHolder_1 = require("../../Manager/ControllerHolder"),
    ModelManager_1 = require("../../Manager/ModelManager"),
    WaitEntityTask_1 = require("../../World/Define/WaitEntityTask"),
    LevelFlowActionBase_1 = require("./LevelFlowActionBase"),
    WAITE_ENTITY_PRELOAD_TIME = 6e4;
class LevelFlowPreload extends LevelFlowActionBase_1.LevelFlowActionBase {
    constructor() {
        super(...arguments), this.g6f = void 0
    }
    Init(e) {
        return this.g6f = e, this
    }
    OnExecute() {
        var e, o = this.g6f;
        "PreloadFlows" === o.PreloadObjectType.Type ? (e = o.PreloadObjectType.FlowData, ControllerHolder_1
            .ControllerHolder.PreloadControllerNew.PreloadPlot(e.FlowListName, e.FlowId, e.StateId), this
            .FinishExecute(!0)) : "PreloadMp4s" === o.PreloadObjectType.Type ? (!(e = o.PreloadObjectType
            .Mp4s) || e.length < 1 ? Log_1.Log.CheckInfo() && Log_1.Log.Info("LevelFlow", 45,
            "[VideoBp] Mp4数组异常") : (ControllerHolder_1.ControllerHolder.VideoBpController.PreloadMp4s(
            e), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.AddGuaranteeAction,
                "LevelEventPreload", void 0, {
                    Name: "Preload",
                    Params: {
                        Mp4Names: e
                    }
                }, !0)), this.FinishExecute(!0)) : ("PreloadPhantomCharacterForSkill" !== o
            .PreloadObjectType.Type && "PreloadTrialCharacterForSkill" !== o.PreloadObjectType.Type || this
            .ZE1(o), "PreloadLinkResource" === o.PreloadObjectType.Type && this.yLd(o))
    }
    ZE1(e) {
        var e = e.PreloadObjectType,
            o = e.Type,
            r = [];
        if ("PreloadTrialCharacterForSkill" === o)
            for (const a of e.CharacterGroupNew) r.push(a.CharacterId);
        else if ("PreloadPhantomCharacterForSkill" === o) {
            o = e.Id, e = PhantomFormationById_1.configPhantomFormationById.GetConfig(o);
            if (e)
                for (const i of e.Roles) r.push(i)
        }
        var l = [];
        for (const n of r) {
            var t = ModelManager_1.ModelManager.SceneTeamModel.GetPreloadEntityData(n);
            t && l.push(t[0])
        }
        l.length <= 0 ? (Log_1.Log.CheckInfo() && Log_1.Log.Info("LevelFlow", 48, "[PreloadRole] 无预加载实体", [
            "RoleIdList", r
        ]), this.FinishExecute(!0)) : (Log_1.Log.CheckInfo() && Log_1.Log.Info("LevelFlow", 48,
                "[PreloadRole] 开始等待实体加载", ["CreatureDataIdList", l]), WaitEntityTask_1.WaitEntityTask
            .Create("LevelEventPreloadRole.ExecuteNew", l, e => {
                Log_1.Log.CheckInfo() && Log_1.Log.Info("LevelFlow", 48, "[PreloadRole] 实体加载结束", [
                    "Result", e
                ]), this.FinishExecute(!0)
            }, WAITE_ENTITY_PRELOAD_TIME))
    }
    yLd(e) {
        const o = e.PreloadObjectType;
        ControllerHolder_1.ControllerHolder.BattleLinkController.PreloadRes(o.LinkResourceId)
            .then(() => {
                Log_1.Log.CheckInfo() && Log_1.Log.Info("LevelFlow", 67, "[PreloadLinkRes]资源预加载完成", [
                    "LinkResourceId", o.LinkResourceId
                ])
            })
            .catch(() => {
                Log_1.Log.CheckInfo() && Log_1.Log.Info("LevelFlow", 67, "[PreloadLinkRes]资源预加载失败", [
                    "LinkResourceId", o.LinkResourceId
                ])
            })
            .finally(() => {
                this.FinishExecute(!0)
            })
    }
}
exports.LevelFlowPreload = LevelFlowPreload;
//# sourceMappingURL=LevelFlowPreload.js.map
