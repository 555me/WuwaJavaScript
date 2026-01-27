"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.TeleportMisc = void 0;
const Log_1 = require("../../../Core/Common/Log"),
    Protocol_1 = require("../../../Core/Define/Net/Protocol"),
    Net_1 = require("../../../Core/Net/Net"),
    GlobalData_1 = require("../../GlobalData"),
    ConfigManager_1 = require("../../Manager/ConfigManager"),
    ControllerHolder_1 = require("../../Manager/ControllerHolder"),
    ModelManager_1 = require("../../Manager/ModelManager"),
    ConfirmBoxDefine_1 = require("../ConfirmBox/ConfirmBoxDefine"),
    ReconnectDefine_1 = require("../ReConnect/ReconnectDefine");
class TeleportMisc {
    static SendTeleportTransferRequest(e) {
        this.ShowTeleportConfirmBox(() => {
            this.t4_(e, () => {
                ModelManager_1.ModelManager.InstanceDungeonModel.ClearInstanceDungeonInfo()
            })
        }) || this.t4_(e)
    }
    static t4_(e, o) {
        ModelManager_1.ModelManager.LoadingModel.TargetTeleportId = e, this.SendTeleportTransferRequestById(e, o)
    }
    static SendTeleportTransferRequestById(e, o) {
        ModelManager_1.ModelManager.GameModeModel.IsTeleport = !0, ModelManager_1.ModelManager.GameModeModel.AddLoadMapHandle("SendTeleportTransferRequestById");
        e = Protocol_1.Aki.Protocol.mCs.create({
            s5n: e
        });
        Net_1.Net.Call(16317, e, e => {
            ModelManager_1.ModelManager.GameModeModel.RemoveLoadMapHandle("SendTeleportTransferRequestById"), GlobalData_1.GlobalData.World ? e.Q4n !== Protocol_1.Aki.Protocol.Q4n.Proto_ErrPlayerIsTeleportCanNotDoTeleport && (e.Q4n !== Protocol_1.Aki.Protocol.Q4n.KRs ? (ModelManager_1.ModelManager.GameModeModel.IsTeleport = !1, e.Q4n !== Protocol_1.Aki.Protocol.Q4n.Proto_ErrSceneBlockSplitNotBlock && ControllerHolder_1.ControllerHolder.ErrorCodeController.OpenErrorCodeTipView(e.Q4n, 20849)) : o?.()) : ModelManager_1.ModelManager.GameModeModel.IsTeleport = !1
        })
    }
    static ShowTeleportConfirmBox(e = () => {}) {
        var o = ModelManager_1.ModelManager.InstanceDungeonModel.GetCurrentDungeonTelExitConfirmId();
        return void 0 !== o && 0 < o && ((o = new ConfirmBoxDefine_1.ConfirmBoxDataNew(o)).FunctionMap.set(2, () => {
            e()
        }), ControllerHolder_1.ControllerHolder.ConfirmBoxController.ShowConfirmBoxNew(o), !0)
    }
    static SendTeleportTransferRequestByEntityId(e) {
        ModelManager_1.ModelManager.GameModeModel.IsTeleport = !0;
        e = ConfigManager_1.ConfigManager.MapConfig.GetInstEntityTeleportConfigById(e), e = Protocol_1.Aki.Protocol.vwm.create({
            r6n: e.InstId,
            A5n: e.EntityConfigId
        });
        Net_1.Net.Call(25409, e, e => {
            GlobalData_1.GlobalData.World ? e.Q4n !== Protocol_1.Aki.Protocol.Q4n.Proto_ErrPlayerIsTeleportCanNotDoTeleport && e.Q4n !== Protocol_1.Aki.Protocol.Q4n.KRs && (ModelManager_1.ModelManager.GameModeModel.IsTeleport = !1, ControllerHolder_1.ControllerHolder.ErrorCodeController.OpenErrorCodeTipView(e.Q4n, 27916)) : ModelManager_1.ModelManager.GameModeModel.IsTeleport = !1
        })
    }
    static BackToGameIfTargetPositionInvalid(e, o) {
        var r = ModelManager_1.ModelManager.GameModeModel.MapId,
            [t, n] = ControllerHolder_1.ControllerHolder.ResourceManagerController.IsBlockResourceDownloaded(r, e);
        return !(t && !n || ((t = new ConfirmBoxDefine_1.ConfirmBoxDataNew(405)).FunctionMap.set(1, () => {
            ControllerHolder_1.ControllerHolder.ConfirmBoxController.CloseConfirmBoxView(), ControllerHolder_1.ControllerHolder.ReConnectController.Logout(ReconnectDefine_1.ELogoutReason.InvalidTeleportPosition)
        }), ControllerHolder_1.ControllerHolder.ConfirmBoxController.ShowNetWorkConfirmBoxView(t), 0 <= (n = ControllerHolder_1.ControllerHolder.ResourceManagerController.GetMapBlockFromPosition(r, e)) && ControllerHolder_1.ControllerHolder.ResourceManagerController.PushCurBlock([n], "传送保底,回到登陆界面"), Log_1.Log.CheckError() && Log_1.Log.Error("Teleport", 60, "传送: 目标位置所在区块资源未下载, 回到登录界面", ["mapId", r], ["position", e], ["reason", o]), 0))
    }
}
exports.TeleportMisc = TeleportMisc;
//# sourceMappingURL=TeleportMisc.js.map