"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.GachaController = void 0;
const Log_1 = require("../../../Core/Common/Log"),
    Protocol_1 = require("../../../Core/Define/Net/Protocol"),
    Net_1 = require("../../../Core/Net/Net"),
    EventDefine_1 = require("../../Common/Event/EventDefine"),
    EventSystem_1 = require("../../Common/Event/EventSystem"),
    TimeUtil_1 = require("../../Common/TimeUtil"),
    KuroSdkReport_1 = require("../../KuroSdk/KuroSdkReport"),
    ConfigManager_1 = require("../../Manager/ConfigManager"),
    ControllerHolder_1 = require("../../Manager/ControllerHolder"),
    ModelManager_1 = require("../../Manager/ModelManager"),
    CharacterUtils_1 = require("../../NewWorld/Character/CharacterUtils"),
    UiControllerBase_1 = require("../../Ui/Base/UiControllerBase"),
    InputManager_1 = require("../../Ui/Input/InputManager"),
    UiManager_1 = require("../../Ui/UiManager"),
    ConfirmBoxDefine_1 = require("../ConfirmBox/ConfirmBoxDefine"),
    UiModelResourcesManager_1 = require("../UiComponent/UiModelResourcesManager"),
    GachaDefine_1 = require("./GachaDefine"),
    GachaModel_1 = require("./GachaModel");
class GachaController extends UiControllerBase_1.UiControllerBase {
        static OnInit() {
            return InputManager_1.InputManager.RegisterOpenViewFunc("GachaMainView", GachaController.YHt), !0
        }
        static OnAddEvents() {
            EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnFunctionOpenSet, this.JHt), EventSystem_1
                .EventSystem.Add(EventDefine_1.EEventName.OnFunctionOpenUpdate, this.JHt), EventSystem_1.EventSystem
                .Add(EventDefine_1.EEventName.CrossDay, this.zHt), EventSystem_1.EventSystem.Add(EventDefine_1
                    .EEventName.AfterCloseGachaScene, this.OnAfterCloseGachaScent), EventSystem_1.EventSystem.Add(
                    EventDefine_1.EEventName.WorldDoneAndCloseLoading, this.nye)
        }
        static OnRemoveEvents() {
            EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnFunctionOpenSet, this.JHt), EventSystem_1
                .EventSystem.Remove(EventDefine_1.EEventName.OnFunctionOpenUpdate, this.JHt), EventSystem_1
                .EventSystem.Remove(EventDefine_1.EEventName.CrossDay, this.zHt), EventSystem_1.EventSystem.Remove(
                    EventDefine_1.EEventName.AfterCloseGachaScene, this.OnAfterCloseGachaScent), EventSystem_1
                .EventSystem.Remove(EventDefine_1.EEventName.WorldDoneAndCloseLoading, this.nye)
        }
        static OnRegisterNetEvent() {
            Net_1.Net.Register(20983, GachaController.OnGachaResultNotify), Net_1.Net.Register(25718,
                GachaController.OnGachaNewNotify)
        }
        static OnUnRegisterNetEvent() {
            Net_1.Net.UnRegister(20983), Net_1.Net.UnRegister(25718)
        }
        static CanCloseView() {
            return !!ModelManager_1.ModelManager.GachaModel.CanCloseView || (EventSystem_1.EventSystem.Emit(
                EventDefine_1.EEventName.CloseGachaSceneView), Log_1.Log.CheckDebug() && Log_1.Log.Debug(
                "Gacha", 27, "GachaController关闭GachaScene"), !1)
        }
        static GachaHistoryRequest(e) {}
        static IsNewRole(e) {
            var a = !GachaController.ZHt.has(e);
            return a && GachaController.ZHt.add(e), a
        }
        static async GachaRequest(e, a, r) {
            var o = Protocol_1.Aki.Protocol.Jrs.create();
            o.t9n = e, o.i9n = a;
            ModelManager_1.ModelManager.RoleModel.GetRoleList()
                .forEach(e => {
                    e && GachaController.ZHt.add(e.GetDataId())
                });
            var n, o = await Net_1.Net.CallAsync(18251, o);
            o && (o.Q4n === Protocol_1.Aki.Protocol.Q4n.Proto_ErrGachaIsNotInOpenTime ? (n = new ConfirmBoxDefine_1
                    .ConfirmBoxDataNew(67), ControllerHolder_1.ControllerHolder.ConfirmBoxController
                    .ShowConfirmBoxNew(n), this.zHt()) : o.Q4n !== Protocol_1.Aki.Protocol.Q4n.KRs ?
                ControllerHolder_1.ControllerHolder.ErrorCodeController.OpenErrorCodeTipView(o.Q4n, 27660) : (
                    ModelManager_1.ModelManager.GachaModel.UpdateCount(e, a, r), ModelManager_1.ModelManager
                    .GachaModel.CurGachaResult = o.tws, UiManager_1.UiManager.OpenView("DrawMainView"),
                    KuroSdkReport_1.KuroSdkReport.OnGachaResult(e, o.tws)))
        }
        static async GachaPoolDetailRequestAsync(e) {
            var a = Protocol_1.Aki.Protocol._m_.create(),
                e = (a.o9n = e, await Net_1.Net.CallAsync(26354, a));
            return e.Q4n !== Protocol_1.Aki.Protocol.Q4n.KRs && ControllerHolder_1.ControllerHolder
                .ErrorCodeController.OpenErrorCodeTipView(e.Q4n, 16105), e
        }
        static GachaInfoRequest(a, e = 0) {
            var r = TimeUtil_1.TimeUtil.GetServerTime() - this.ejt;
            this.ejt = TimeUtil_1.TimeUtil.GetServerTime(), r < this.tjt ? a && !UiManager_1.UiManager.IsViewOpen(
                "GachaMainView") && UiManager_1.UiManager.OpenView("GachaMainView") : (r = Protocol_1.Aki
                .Protocol.Xrs.create(), Net_1.Net.Call(24476, r, e => {
                    e ? e.Q4n !== Protocol_1.Aki.Protocol.Q4n.KRs ? ControllerHolder_1.ControllerHolder
                        .ErrorCodeController.OpenErrorCodeTipView(e.Q4n, 17163) : ModelManager_1
                        .ModelManager.LoadingModel?.IsLoading ? Log_1.Log.CheckInfo() && Log_1.Log.Info(
                            "Gacha", 34, "[GachaController.GachaInfoRequest] 在Loading中,打开抽卡界面取消") : (Log_1
                            .Log.CheckDebug() && Log_1.Log.Debug("Gacha", 34, "抽卡服务端数据:", ["Result", JSON
                                .stringify(e)
                            ]), ModelManager_1.ModelManager.GachaModel.InitGachaInfoMap(e.zUs),
                            ModelManager_1.ModelManager.GachaModel.TodayResultCount = e.ZUs, ModelManager_1
                            .ModelManager.GachaModel.RecordId = e.ews, EventSystem_1.EventSystem.Emit(
                                EventDefine_1.EEventName.RefreshGachaMainView), EventSystem_1.EventSystem
                            .Emit(EventDefine_1.EEventName.OnOpenGachaChanged), a && !UiManager_1.UiManager
                            .IsViewOpen("GachaMainView") && UiManager_1.UiManager.OpenView("GachaMainView")
                            ) : Log_1.Log.CheckError() && Log_1.Log.Error("Gacha", 8, "请求抽奖数据失败")
                }))
        }
        static async GachaInfoRequestAsync() {
            var e = TimeUtil_1.TimeUtil.GetServerTime() - this.ejt;
            this.ejt = TimeUtil_1.TimeUtil.GetServerTime(), e < this.tjt || (e = Protocol_1.Aki.Protocol.Xrs
                .create(), (e = await Net_1.Net.CallAsync(24476, e)) ? e.Q4n !== Protocol_1.Aki.Protocol.Q4n
                .KRs ? ControllerHolder_1.ControllerHolder.ErrorCodeController.OpenErrorCodeTipView(e.Q4n,
                    17163) : ModelManager_1.ModelManager.LoadingModel?.IsLoading ? Log_1.Log.CheckInfo() &&
                Log_1.Log.Info("Gacha", 34, "[GachaController.GachaInfoRequest] 在Loading中,打开抽卡界面取消") : (Log_1
                    .Log.CheckDebug() && Log_1.Log.Debug("Gacha", 34, "抽卡服务端数据-Async:", ["Result", JSON
                        .stringify(e)
                    ]), ModelManager_1.ModelManager.GachaModel.InitGachaInfoMap(e.zUs), ModelManager_1
                    .ModelManager.GachaModel.TodayResultCount = e.ZUs, ModelManager_1.ModelManager.GachaModel
                    .RecordId = e.ews, EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName
                        .RefreshGachaMainView), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName
                        .OnOpenGachaChanged)) : Log_1.Log.CheckError() && Log_1.Log.Error("Gacha", 8,
                    "请求抽奖数据失败"))
        }
        static TryGachaInfoRequest(a) {
            var e = TimeUtil_1.TimeUtil.GetServerTime() - this.ejt,
                e = (this.ejt = TimeUtil_1.TimeUtil.GetServerTime(), e < this.tjt && a?.(!0), Protocol_1.Aki
                    .Protocol.Xrs.create());
            Net_1.Net.Call(24476, e, e => {
                e ? e.Q4n !== Protocol_1.Aki.Protocol.Q4n.KRs ? (ControllerHolder_1.ControllerHolder
                        .ErrorCodeController.OpenErrorCodeTipView(e.Q4n, 17163), a?.(!1)) : ModelManager_1
                    .ModelManager.LoadingModel?.IsLoading ? (Log_1.Log.CheckInfo() && Log_1.Log.Info(
                        "Gacha", 34, "[GachaController.GachaInfoRequest] 在Loading中,打开抽卡界面取消"), a?.(!1)) : (
                        Log_1.Log.CheckDebug() && Log_1.Log.Debug("Gacha", 34, "抽卡服务端数据:", ["Result", JSON
                            .stringify(e)
                        ]), ModelManager_1.ModelManager.GachaModel.InitGachaInfoMap(e.zUs), ModelManager_1
                        .ModelManager.GachaModel.TodayResultCount = e.ZUs, ModelManager_1.ModelManager
                        .GachaModel.RecordId = e.ews, EventSystem_1.EventSystem.Emit(EventDefine_1
                            .EEventName.RefreshGachaMainView), EventSystem_1.EventSystem.Emit(EventDefine_1
                            .EEventName.OnOpenGachaChanged), a?.(!0)) : (Log_1.Log.CheckError() && Log_1.Log
                        .Error("Gacha", 8, "请求抽奖数据失败"), a?.(!1))
            })
        }
        static OpenGachaView(a) {
            this.TryGachaInfoRequest(e => {
                e && !UiManager_1.UiManager.IsViewOpen("GachaMainView") && UiManager_1.UiManager.OpenView(
                    "GachaMainView", a)
            })
        }
        static CloseAndOpenGachaView(a, r) {
            this.TryGachaInfoRequest(e => {
                e && ((e = UiManager_1.UiManager.GetViewByName("GachaMainView")) ? (UiManager_1.UiManager
                    .NormalResetToView("GachaMainView"), void 0 !== r && e.SelectGachaTagById && e
                    .SelectGachaTagById(r)) : UiManager_1.UiManager.CloseAndOpenView(a,
                    "GachaMainView", r))
            })
        }
        static GachaUsePoolRequest(a, r) {
            var e = Protocol_1.Aki.Protocol.eos.create();
            e.t9n = a, e.o9n = r, Net_1.Net.Call(22768, e, e => {
                e ? e.Q4n !== Protocol_1.Aki.Protocol.Q4n.KRs ? ControllerHolder_1.ControllerHolder
                    .ErrorCodeController.OpenErrorCodeTipView(e.Q4n, 21596) : (e = ModelManager_1
                        .ModelManager.GachaModel.GetGachaInfo(a)) ? (e.UsePoolId = r, EventSystem_1
                        .EventSystem.Emit(EventDefine_1.EEventName.GachaPoolSelectResponse, a, r)) : Log_1
                    .Log.CheckError() && Log_1.Log.Error("Gacha", 43, "卡池设置失败") : Log_1.Log.CheckError() &&
                    Log_1.Log.Error("Gacha", 43, "选择卡池失败")
            })
        }
        static PreloadGachaResultResource(e) {
            const i = [],
                _ = new Map;
            ModelManager_1.ModelManager.GachaModel.CurGachaResult.forEach((e, a) => {
                var r = e.e9n.L8n;
                let o;
                switch (ConfigManager_1.ConfigManager.GachaConfig.GetItemIdType(r)) {
                    case 1:
                        var n = ConfigManager_1.ConfigManager.GachaConfig.GetRoleInfoById(r),
                            t = (_.get(r) || (_.set(r, !0), i.push(...UiModelResourcesManager_1
                                    .UiModelResourcesManager.GetRoleResourcesPath(n.Id))), ModelManager_1
                                .ModelManager.WeaponModel.GetWeaponIdByRoleDataId(n.Id)),
                            t = (o = UiModelResourcesManager_1.UiModelResourcesManager
                                .GetWeaponResourcesPath(t), _.get(r) || (_.set(r, !0), i.push(...o)),
                                ConfigManager_1.ConfigManager.RoleConfig.GetRoleConfig(n.Id));
                        i.push(...UiModelResourcesManager_1.UiModelResourcesManager.GetHuluResourcesPath(
                            CharacterUtils_1.CharacterUtils.GetHuluModelId(t.PartyId)));
                        break;
                    case 2:
                        o = UiModelResourcesManager_1.UiModelResourcesManager.GetWeaponResourcesPath(r), _
                            .get(r) || (_.set(r, !0), i.push(...o))
                }
            }), UiModelResourcesManager_1.UiModelResourcesManager.LoadUiModelResources(i, e)
        }
        static CommonShowRoleResult(e, a, r) {
            var o = e.wb_.s5n;
            if (1 === ConfigManager_1.ConfigManager.InventoryConfig.GetItemDataTypeByConfigId(o)) {
                var n = new Array,
                    t = new GachaModel_1.GachaResult,
                    i = new Protocol_1.Aki.Protocol.e9n;
                i.L8n = o, i.n9n = 1, t.e9n = i;
                const _ = [];
                e.gws?.forEach(e => {
                    _.push(new Protocol_1.Aki.Protocol.e9n({
                        L8n: e.s5n,
                        n9n: e.m9n
                    }))
                }), t.h9n = _, n.push(t);
                o = {
                    SkipOnLoadResourceFinish: a,
                    ResultViewHideExtraReward: r,
                    IsOnlyShowGold: !1
                };
                UiManager_1.UiManager.IsViewOpen("DrawMainView") || UiManager_1.UiManager.IsViewOpen(
                    "GachaScanView") ? ModelManager_1.ModelManager.GachaModel.CacheGachaInfo({
                    ResultViewData: o,
                    GachaResult: n
                }) : (ModelManager_1.ModelManager.GachaModel.CurGachaResult = n, o.SkipOnLoadResourceFinish ?
                    UiManager_1.UiManager.OpenView("GachaScanView", o) : UiManager_1.UiManager.OpenView(
                        "DrawMainView", o))
            }
        }
    }(exports.GachaController = GachaController)
    .ZHt = new Set, GachaController.YHt = () => {
        GachaController.OpenGachaMainView(!0)
    }, GachaController.nye = () => {
        !ModelManager_1.ModelManager.FunctionModel?.IsOpen(10009) || UiManager_1.UiManager.IsViewOpen(
            "GachaMainView") || GachaController.GachaInfoRequest(!1)
    }, GachaController.OnGachaNewNotify = e => {
        ModelManager_1.ModelManager.FunctionModel?.IsOpen(10009) && (UiManager_1.UiManager.IsViewOpen("DrawMainView") ||
            UiManager_1.UiManager.IsViewOpen("GachaScanView") || UiManager_1.UiManager.IsViewOpen(
            "GachaResultView") ? ModelManager_1.ModelManager.GachaModel.IsCacheShowNewNotify = !0 : UiManager_1
            .UiManager.IsViewOpen("GachaMainView") ? EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName
                .GachaNewNotify) : GachaController.GachaInfoRequest(!1))
    }, GachaController.OnGachaResultNotify = e => {
        var a;
        UiManager_1.UiManager.IsViewOpen("DrawMainView") || UiManager_1.UiManager.IsViewOpen("GachaScanView") ? (a = {
            SkipOnLoadResourceFinish: !1,
            ResultViewHideExtraReward: !1,
            IsOnlyShowGold: !1
        }, ModelManager_1.ModelManager.GachaModel.CacheGachaInfo({
            ResultViewData: a,
            GachaResult: e.tws
        })) : (ModelManager_1.ModelManager.GachaModel.CurGachaResult = e.tws, UiManager_1.UiManager.OpenView(
            "DrawMainView"))
    }, GachaController.JHt = (e, a) => {
        10009 === e && a && (ModelManager_1.ModelManager.GachaModel.InitGachaPoolOpenRecord(), GachaController
            .GachaInfoRequest(!1))
    }, GachaController.zHt = () => {
        UiManager_1.UiManager.IsViewOpen("GachaMainView") && GachaController.GachaInfoRequest(!1)
    }, GachaController.OpenGachaMainView = (e = !1) => {
        ModelManager_1.ModelManager.FunctionModel.IsOpen(10009) && GachaController.GachaInfoRequest(!0, e)
    }, GachaController.ejt = 0, GachaController.tjt = 1, GachaController.OnAfterCloseGachaScent = () => {
        var e = ModelManager_1.ModelManager.GachaModel.GetCachedGachaInfo();
        e && (ModelManager_1.ModelManager.GachaModel.CurGachaResult = e.GachaResult, e.ResultViewData
            .SkipOnLoadResourceFinish ? UiManager_1.UiManager.OpenView("GachaScanView", e.ResultViewData) :
            UiManager_1.UiManager.OpenView("DrawMainView", e.ResultViewData))
    }, GachaController.OpenGachaSelectionView = e => {
        var a;
        UiManager_1.UiManager.IsViewOpen("GachaSelectionView") ? EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName
            .GachaSelectionViewRefresh, e) : ((a = new GachaDefine_1.GachaSelectionViewData)
            .GachaInfo = e, UiManager_1.UiManager.OpenView("GachaSelectionView", a))
    };
//# sourceMappingURL=GachaController.js.map
