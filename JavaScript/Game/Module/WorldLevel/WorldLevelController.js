"use strict";
var _a;
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.WorldLevelController = void 0;
const UE = require("ue"),
    Protocol_1 = require("../../../Core/Define/Net/Protocol"),
    Net_1 = require("../../../Core/Net/Net"),
    EventCSharpBridge_1 = require("../../Common/Event/EventCSharpBridge"),
    EventDefine_1 = require("../../Common/Event/EventDefine"),
    EventSystem_1 = require("../../Common/Event/EventSystem"),
    EffectSystem_1 = require("../../Effect/EffectSystem"),
    Global_1 = require("../../Global"),
    GlobalData_1 = require("../../GlobalData"),
    ConfigManager_1 = require("../../Manager/ConfigManager"),
    ControllerHolder_1 = require("../../Manager/ControllerHolder"),
    ModelManager_1 = require("../../Manager/ModelManager"),
    UiControllerBase_1 = require("../../Ui/Base/UiControllerBase"),
    UiManager_1 = require("../../Ui/UiManager"),
    EffectUtil_1 = require("../../Utils/EffectUtil"),
    ScrollingTipsController_1 = require("../ScrollingTips/ScrollingTipsController");
class WorldLevelController extends UiControllerBase_1.UiControllerBase {
    static OnAddEvents() {
        EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OriginWorldLevelUp, this.OnOriginWorldLevelUp),
            EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.BackLoginView, this.loo), EventSystem_1
            .EventSystem.Add(EventDefine_1.EEventName.CloseView, this.$Ge), EventSystem_1.EventSystem.Add(
                EventDefine_1.EEventName.CsRequestShowWorldLevelUpEffect, this.fxg), EventSystem_1.EventSystem
            .Add(EventDefine_1.EEventName.CsRequestDestroyWorldLevelUpEffect, this.gxg), EventSystem_1
            .EventSystem.Add(EventDefine_1.EEventName.CsRequestWorldLevelChangeInFight, this.Cxg), EventSystem_1
            .EventSystem.Add(EventDefine_1.EEventName.CsRequestDownWorldLevel, this.pxg), EventSystem_1
            .EventSystem.Add(EventDefine_1.EEventName.CsRequestRegainWorldLevel, this.vxg)
    }
    static OnRemoveEvents() {
        EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OriginWorldLevelUp, this
            .OnOriginWorldLevelUp), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.BackLoginView,
                this.loo), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.CloseView, this.$Ge),
            EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.CsRequestShowWorldLevelUpEffect, this
            .fxg), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.CsRequestDestroyWorldLevelUpEffect,
                this.gxg), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName
                .CsRequestWorldLevelChangeInFight, this.Cxg), EventSystem_1.EventSystem.Remove(EventDefine_1
                .EEventName.CsRequestDownWorldLevel, this.pxg), EventSystem_1.EventSystem.Remove(EventDefine_1
                .EEventName.CsRequestRegainWorldLevel, this.vxg)
    }
    static OnRegisterNetEvent() {}
    static OnUnRegisterNetEvent() {}
    static OnBasicInfoNotify(e) {
        this.SetWorldLevelAttributes(e)
    }
    static OnPlayerAttrNotify(e) {
        this.SetWorldLevelAttributes(e)
    }
    static SetWorldLevelAttributes(e) {
        for (const o of e) {
            var t, r;
            o.Z4n === Protocol_1.Aki.Protocol.LNs.uSs && (ModelManager_1.ModelManager.WorldLevelModel
                    .OriginWorldLevel = o.jSs), o.Z4n === Protocol_1.Aki.Protocol.LNs.cSs && (ModelManager_1
                    .ModelManager.WorldLevelModel.CurWorldLevel = o.jSs), o.Z4n === Protocol_1.Aki.Protocol.LNs
                .uOs && (ModelManager_1.ModelManager.WorldLevelModel.LastChangeWorldLevelTimeStamp = o.jSs), o
                .Z4n === Protocol_1.Aki.Protocol.LNs.v7n && (ModelManager_1.ModelManager.WorldLevelModel.Sex = o
                    .jSs, ModelManager_1.ModelManager.PersonalModel.SetSex(o.jSs)), o.Z4n === Protocol_1.Aki
                .Protocol.LNs.Proto_Sign && ModelManager_1.ModelManager.PersonalModel.SetSignature(o.j8n), o
                .Z4n === Protocol_1.Aki.Protocol.LNs.Proto_PlayerTitle && (r = 2 === (t = o.j8n.split("_"))
                    .length ? parseInt(t[1]) : void 0, ModelManager_1.ModelManager.PersonalModel
                    .SetDressedPlayerTitle(parseInt(t[0]), r))
        }
    }
    static SendWorldLevelDownRequest() {
        var e = Protocol_1.Aki.Protocol.q0s.create();
        Net_1.Net.Call(16843, e, e => {
            e && (e.Q4n === Protocol_1.Aki.Protocol.Q4n.KRs ? (ModelManager_1.ModelManager
                    .WorldLevelModel.OriginWorldLevel = e.uSs, ModelManager_1.ModelManager
                    .WorldLevelModel.CurWorldLevel = e.cSs, ModelManager_1.ModelManager
                    .WorldLevelModel.LastChangeWorldLevelTimeStamp = e.uOs,
                    ScrollingTipsController_1.ScrollingTipsController.ShowTipsByText(
                        WorldLevelController.GetLocalText("WorldLevelAdjustTo", ModelManager_1
                            .ModelManager.WorldLevelModel.CurWorldLevel.toString()))) :
                ControllerHolder_1.ControllerHolder.ErrorCodeController.OpenErrorCodeTipView(e.Q4n,
                    25115))
        })
    }
    static SendWorldLevelRegainRequest() {
        var e = Protocol_1.Aki.Protocol.O0s.create();
        Net_1.Net.Call(22374, e, e => {
            e && (e.Q4n === Protocol_1.Aki.Protocol.Q4n.KRs ? (ModelManager_1.ModelManager
                    .WorldLevelModel.OriginWorldLevel = e.uSs, ModelManager_1.ModelManager
                    .WorldLevelModel.CurWorldLevel = e.cSs, ModelManager_1.ModelManager
                    .WorldLevelModel.LastChangeWorldLevelTimeStamp = e.uOs,
                    ScrollingTipsController_1.ScrollingTipsController.ShowTipsByText(
                        WorldLevelController.GetLocalText("WorldLevelAdjustTo", ModelManager_1
                            .ModelManager.WorldLevelModel.CurWorldLevel.toString()))) :
                ControllerHolder_1.ControllerHolder.ErrorCodeController.OpenErrorCodeTipView(e.Q4n,
                    18394))
        })
    }
    static GetLocalText(e, t) {
        var e = ConfigManager_1.ConfigManager.TextConfig.GetTextById(e),
            r = UE.NewArray(UE.BuiltinString);
        return r.Add(t), UE.KuroStaticLibrary.KuroFormatText(e ?? "", r)
    }
}
exports.WorldLevelController = WorldLevelController, (_a = WorldLevelController)
    .OnOriginWorldLevelUp = () => {
        UiManager_1.UiManager.IsViewShow("WorldLevelUpView") ? EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName
            .WorldLevelUpViewRefresh) : UiManager_1.UiManager.OpenView("WorldLevelUpView")
    }, WorldLevelController.OpenWorldLevelInfoView = () => {
        UiManager_1.UiManager.IsViewShow("WorldLevelInfoView") || UiManager_1.UiManager.OpenView("WorldLevelInfoView")
    }, WorldLevelController.$Ge = e => {
        "FunctionView" === e && UiManager_1.UiManager.IsViewShow("WorldLevelInfoView") && UiManager_1.UiManager
            .CloseView("WorldLevelInfoView")
    }, WorldLevelController.loo = () => {
        UiManager_1.UiManager.IsViewShow("WorldLevelInfoView") && UiManager_1.UiManager.CloseView("WorldLevelInfoView")
    }, WorldLevelController.rvi = 0, WorldLevelController.fxg = () => {
        var e, t, r, o;
        Global_1.Global.BaseCharacter && (e = EffectUtil_1.EffectUtil.GetEffectPath("WorldLevelUpEffect")) && 0 !== e
            .length && (t = (r = Global_1.Global.BaseCharacter)
                .D_GetTransform(), r = r.CapsuleComponent.CapsuleHalfHeight, (o = t.GetLocation())
                .Z -= r, t.SetLocation(o), _a.rvi = EffectSystem_1.EffectSystem.SpawnUnloopedEffect(GlobalData_1
                    .GlobalData.World, t, e, "[WorldLevelUpView.PlayWorldLevelUpEffect]"), EffectSystem_1.EffectSystem
                .SetAdditionTimeScale(15, _a.rvi, ModelManager_1.ModelManager.CharacterModel
                    .InverseSelfCenteredTimeDilation))
    }, WorldLevelController.gxg = () => {
        EffectSystem_1.EffectSystem.IsValid(_a.rvi) && (EffectSystem_1.EffectSystem.StopEffectById(_a.rvi,
            "[WorldLevelUpView.RecycleEffect]", !0), _a.rvi = 0)
    }, WorldLevelController.Cxg = () => {
        var e = Global_1.Global.BaseCharacter?.CharacterActorComponent.Entity.GetComponent(221)
            ?.HasTag(1996802261);
        EventCSharpBridge_1.EventCSharpBridge.Emit(EventDefine_1.EEventName.TsResponseWorldLevelChangeInFight, e ?? !1)
    }, WorldLevelController.pxg = () => {
        _a.SendWorldLevelDownRequest()
    }, WorldLevelController.vxg = () => {
        _a.SendWorldLevelRegainRequest()
    };
//# sourceMappingURL=WorldLevelController.js.map
