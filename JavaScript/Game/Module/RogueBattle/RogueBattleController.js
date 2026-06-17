"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.RogueBattleController = void 0;
const Log_1 = require("../../../Core/Common/Log"),
    Protocol_1 = require("../../../Core/Define/Net/Protocol"),
    Net_1 = require("../../../Core/Net/Net"),
    StringUtils_1 = require("../../../Core/Utils/StringUtils"),
    EventDefine_1 = require("../../Common/Event/EventDefine"),
    EventSystem_1 = require("../../Common/Event/EventSystem"),
    ConfigManager_1 = require("../../Manager/ConfigManager"),
    ModelManager_1 = require("../../Manager/ModelManager"),
    UiControllerBase_1 = require("../../Ui/Base/UiControllerBase"),
    UiManager_1 = require("../../Ui/UiManager"),
    ErrorCodeController_1 = require("../ErrorCode/ErrorCodeController"),
    WeatherController_1 = require("../Weather/WeatherController");
class RogueBattleController extends UiControllerBase_1.UiControllerBase {
        static OnRegisterNetEvent() {
            Net_1.Net.Register(15369, RogueBattleController.OnRogueRoomInfoNotify), Net_1.Net.Register(23703,
                RogueBattleController.OnRogueResInstOptionsUpdateNotify), Net_1.Net.Register(21932,
                RogueBattleController.OnRogueResGainDataUpdateNotify), Net_1.Net.Register(20068,
                RogueBattleController.OnRogueResElementUpdateNotify), Net_1.Net.Register(16404,
                RogueBattleController.OnRogueResRoleBondUpdateNotify), Net_1.Net.Register(21715,
                RogueBattleController.OnRogueResFormationUpdateNotify)
        }
        static OnUnRegisterNetEvent() {
            Net_1.Net.UnRegister(15369), Net_1.Net.UnRegister(23703), Net_1.Net.UnRegister(21932), Net_1.Net
                .UnRegister(20068), Net_1.Net.UnRegister(16404), Net_1.Net.UnRegister(21715)
        }
        static OnAddEvents() {
            EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.LeaveInstanceDungeon, this
                .OnLeaveInstanceDungeon)
        }
        static OnRemoveEvents() {
            EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.LeaveInstanceDungeon, this
                .OnLeaveInstanceDungeon)
        }
        static async GotoNextRoomRequest() {
            var e = new Protocol_1.Aki.Protocol.UBc,
                e = await Net_1.Net.CallAsync(25757, e);
            e && (e.Q4n !== Protocol_1.Aki.Protocol.Q4n.KRs ? ErrorCodeController_1.ErrorCodeController
                .OpenErrorCodeTipView(e.Q4n, 28133) : Log_1.Log.CheckDebug() && Log_1.Log.Debug("RogueBattle",
                    34, "进入下一层成功"))
        }
        static async SwitchFormationRequest(e) {
            var o = new Protocol_1.Aki.Protocol.El1,
                e = (o.c5n = e, await Net_1.Net.CallAsync(19651, o));
            e?.Q4n !== Protocol_1.Aki.Protocol.Q4n.KRs && e?.Q4n !== Protocol_1.Aki.Protocol.Q4n
                .Proto_ErrUpdateFightRoleRepeated && ErrorCodeController_1.ErrorCodeController.OpenErrorCodeTipView(
                    e.Q4n, 19651)
        }
        static async ChangeFormationAllListRequest(e, o) {
            var t = new Protocol_1.Aki.Protocol.Kr1,
                o = (t.do1 = new Protocol_1.Aki.Protocol.do1, t.do1.Q6n = o.filter(e => 0 !== e), t.c5n = e,
                    await Net_1.Net.CallAsync(18726, t));
            o && (o.Q4n !== Protocol_1.Aki.Protocol.Q4n.KRs && o.Q4n !== Protocol_1.Aki.Protocol.Q4n
                .Proto_ErrUpdateFightRoleRepeated ? ErrorCodeController_1.ErrorCodeController
                .OpenErrorCodeTipView(o.Q4n, 18726) : ModelManager_1.ModelManager.RogueBattleModel
                .UpdateFormationData(e, o.do1))
        }
        static async ChangeFormationRequest(e, o, t) {
            var r = new Protocol_1.Aki.Protocol.Kr1,
                a = ModelManager_1.ModelManager.RogueBattleModel.GetFormationDataByIndex(e);
            a ? (a.Q6n[o] === t ? a.Q6n[o] = 0 : a.Q6n[o] = t, a.Q6n = a.Q6n.filter(e => 0 !== e)
                .concat(a.Q6n.filter(e => 0 === e)), r.do1 = new Protocol_1.Aki.Protocol.do1, r.do1.Q6n = a.Q6n
                .filter(e => 0 !== e), r.c5n = e, (o = await Net_1.Net.CallAsync(18726, r)) && (o.Q4n !==
                    Protocol_1.Aki.Protocol.Q4n.KRs && o.Q4n !== Protocol_1.Aki.Protocol.Q4n
                    .Proto_ErrUpdateFightRoleRepeated ? ErrorCodeController_1.ErrorCodeController
                    .OpenErrorCodeTipView(o.Q4n, 18726) : ModelManager_1.ModelManager.RogueBattleModel
                    .UpdateFormationData(e, o.do1))) : Log_1.Log.CheckError() && Log_1.Log.Error("RogueBattle",
                34, "没有找到阵型数据", ["Index:", e])
        }
        static async SelectTokenRequest(e) {
            var o = new Protocol_1.Aki.Protocol.yEc,
                e = (o.VB1 = e, await Net_1.Net.CallAsync(19869, o));
            e && (e.G9n !== Protocol_1.Aki.Protocol.Q4n.KRs && ErrorCodeController_1.ErrorCodeController
                .OpenErrorCodeTipView(e.G9n, 19869), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName
                    .RogueBattleSelectOption))
        }
        static async OpenBuffSelectViewById(e) {
            var o, t = ModelManager_1.ModelManager.RogueBattleModel.GetOptionDataById(e);
            return t ? (o = this.GetViewNameByGainType(t.hIc), !!UiManager_1.UiManager.IsViewOpen(o) || (Log_1.Log
                .CheckInfo() && Log_1.Log.Info("RogueBattle", 34, "肉鸽选择界面数据:", ["BindId:", e], ["Data:",
                t]), void 0 !== await UiManager_1.UiManager.OpenViewAsync(o, e))) : (Log_1.Log.CheckError() &&
                Log_1.Log.Error("RogueBattle", 34, "没有肉鸽界面数据!"), !1)
        }
        static GetViewNameByGainType(e) {
            switch (e) {
                case Protocol_1.Aki.Protocol.hIc.$9n:
                    return "RogueBattleSelectTokenView";
                case Protocol_1.Aki.Protocol.hIc.mlu:
                    return "RogueBattleRandomEventView";
                case Protocol_1.Aki.Protocol.hIc.Proto_TokenShop:
                    return "RogueBattleShopView";
                case Protocol_1.Aki.Protocol.hIc.hxs:
                    return "RogueBattlePhantomSelectView"
            }
            Log_1.Log.CheckError() && Log_1.Log.Error("RogueBattle", 34, "当前增益类型没有对应的界面数据", ["type", Protocol_1.Aki
                .Protocol.hIc[e]
            ])
        }
    }(exports.RogueBattleController = RogueBattleController)
    .OnLeaveInstanceDungeon = () => {
        ModelManager_1.ModelManager.RogueBattleModel.ClearData()
    }, RogueBattleController.OnRogueResRoleBondUpdateNotify = e => {
        ModelManager_1.ModelManager.RogueBattleModel.UpdateFetterData(e)
    }, RogueBattleController.OnRogueResElementUpdateNotify = e => {
        ModelManager_1.ModelManager.RogueBattleModel.UpdateElementData(e)
    }, RogueBattleController.OnRogueResGainDataUpdateNotify = e => {
        ModelManager_1.ModelManager.RogueBattleModel.UpdateGainData(e)
    }, RogueBattleController.OnRogueRoomInfoNotify = e => {
        var o = ConfigManager_1.ConfigManager.RogueBattleConfig.GetRoomPoolConfig(e.CL_),
            t = ConfigManager_1.ConfigManager.RogueBattleConfig.GetRogueRoomType(e.vqs);
        ModelManager_1.ModelManager.RogueBattleModel.CurrentRoomTypeId = t.RoomType, ModelManager_1.ModelManager
            .RogueBattleModel.CurrentRoomId = e.CL_, StringUtils_1.StringUtils.IsEmpty(o?.RoomsMusicState) ?
            ModelManager_1.ModelManager.RogueBattleModel.CurrentRoomMusicState = t.RoomsMusicState : ModelManager_1
            .ModelManager.RogueBattleModel.CurrentRoomMusicState = o.RoomsMusicState, 0 !== e.pqs ? ModelManager_1
            .ModelManager.WeatherModel.GetWorldWeatherActor()
            .ChangeWeather(e.pqs, 0) : WeatherController_1.WeatherController.StopWeather()
    }, RogueBattleController.OnRogueResInstOptionsUpdateNotify = e => {
        ModelManager_1.ModelManager.RogueBattleModel.UpdateOptionData(e)
    }, RogueBattleController.OnRogueResFormationUpdateNotify = o => {
        for (let e = 0; e < o.uo1.length; e++) ModelManager_1.ModelManager.RogueBattleModel.UpdateFormationData(e, o
            .uo1[e])
    };
//# sourceMappingURL=RogueBattleController.js.map
