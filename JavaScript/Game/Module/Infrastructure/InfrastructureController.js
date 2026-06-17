"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.InfrastructureController = void 0;
const Protocol_1 = require("../../../Core/Define/Net/Protocol"),
    Net_1 = require("../../../Core/Net/Net"),
    EventDefine_1 = require("../../Common/Event/EventDefine"),
    EventSystem_1 = require("../../Common/Event/EventSystem"),
    ControllerHolder_1 = require("../../Manager/ControllerHolder"),
    ModelManager_1 = require("../../Manager/ModelManager"),
    UiLayerType_1 = require("../../Ui/Define/UiLayerType"),
    UiLayer_1 = require("../../Ui/UiLayer"),
    UiManager_1 = require("../../Ui/UiManager"),
    ActivityControllerBase_1 = require("../Activity/ActivityControllerBase"),
    InfrastructureActivityData_1 = require("./Data/InfrastructureActivityData"),
    InfrActivityMainView_1 = require("./View/Activity/InfrActivityMainView");
class InfrastructureController extends ActivityControllerBase_1.ActivityControllerBase {
        OnOpenView(e) {}
        OnGetActivityResource(e) {
            return "UiItem_InfrastructureActivityMain"
        }
        OnCreateSubPageComponent(e) {
            return new InfrActivityMainView_1.InfrActivityMainView
        }
        OnGetIsOpeningActivityRelativeView() {
            for (const e of ["InfrLimitTaskMainView"])
                if (UiManager_1.UiManager.IsViewOpen(e)) return !0;
            return !1
        }
        OnCreateActivityData(e) {
            var r = new InfrastructureActivityData_1.InfrastructureActivityData;
            return ModelManager_1.ModelManager.InfrastructureModel.SetActivityData(r), r
        }
        OnRegisterNetEvent() {
            Net_1.Net.Register(25638, InfrastructureController.z4m), Net_1.Net.Register(24081,
                    InfrastructureController.J4m), Net_1.Net.Register(19308, InfrastructureController.Z4m), Net_1
                .Net.Register(25983, InfrastructureController.t5m), Net_1.Net.Register(17165,
                    InfrastructureController.LKm), Net_1.Net.Register(22983, InfrastructureController.dig)
        }
        OnUnRegisterNetEvent() {
            Net_1.Net.UnRegister(25638), Net_1.Net.UnRegister(24081), Net_1.Net.UnRegister(19308), Net_1.Net
                .UnRegister(25983), Net_1.Net.UnRegister(17165), Net_1.Net.UnRegister(22983)
        }
        static async RequestInfrastructureInfoRequest() {
            var e = Protocol_1.Aki.Protocol.c3m.create(),
                e = await Net_1.Net.CallAsync(29715, e);
            return !ControllerHolder_1.ControllerHolder.ErrorCodeController.CheckErrorCode(e, 19339) && (
                ModelManager_1.ModelManager.InfrastructureModel.SetInfrastructureData(e.F3m), !0)
        }
        static async RequestInfrastructureArchiveTaskReward() {
            var e, r = ModelManager_1.ModelManager.InfrastructureModel,
                t = r.GetLibraryTaskDataByTaskState(Protocol_1.Aki.Protocol.f4m.Proto_InfrTaskFinish)
                .map(e => e.TaskId);
            return 0 !== t.length && ((e = Protocol_1.Aki.Protocol.m3m.create())
                .FLd = t, t = await Net_1.Net.CallAsync(16248, e), !ControllerHolder_1.ControllerHolder
                .ErrorCodeController.CheckErrorCode(t, 15453)) && (EventSystem_1.EventSystem.Emit(EventDefine_1
                .EEventName.InfrastructureArchiveTaskUpdate), UiManager_1.UiManager.IsViewOpen(
                "ActivityRewardPopUpView") && EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName
                .RefreshCommonActivityRewardPopUpView, r.GetScoreRewardData()), !0)
        }
        static async RequestInfrastructurePhoneTaskReward() {
            var e, r = ModelManager_1.ModelManager.InfrastructureModel,
                t = r.GetPhoneTaskDataByTaskState(Protocol_1.Aki.Protocol.f4m.Proto_InfrTaskFinish)
                .map(e => e.TaskId);
            return 0 !== t.length && ((e = Protocol_1.Aki.Protocol.x3m.create())
                .FLd = t, t = await Net_1.Net.CallAsync(27820, e), !ControllerHolder_1.ControllerHolder
                .ErrorCodeController.CheckErrorCode(t, 16530)) && (EventSystem_1.EventSystem.Emit(EventDefine_1
                .EEventName.InfrastructurePhoneTaskUpdate), UiManager_1.UiManager.IsViewOpen(
                "ActivityRewardPopUpView") && EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName
                .RefreshCommonActivityRewardPopUpView, r.GetScoreRewardData()), !0)
        }
        static async RequestInfrastructureLevelUp() {
            var e = Protocol_1.Aki.Protocol.T3m.create(),
                e = await Net_1.Net.CallAsync(16242, e);
            return !ControllerHolder_1.ControllerHolder.ErrorCodeController.CheckErrorCode(e, 23049)
        }
        static async RequestInfrastructureRoadBuild(e) {
            var r = Protocol_1.Aki.Protocol.R3m.create(),
                e = (r.N3m = e, await Net_1.Net.CallAsync(24998, r));
            return !ControllerHolder_1.ControllerHolder.ErrorCodeController.CheckErrorCode(e, 29507)
        }
        static async RequestInfrastructureManualSwitchTraceRoad(e) {
            var r = Protocol_1.Aki.Protocol.p3m.create(),
                r = (r.N3m = e, await Net_1.Net.CallAsync(18047, r));
            return !ControllerHolder_1.ControllerHolder.ErrorCodeController.CheckErrorCode(r, 21591) && (
                ModelManager_1.ModelManager.InfrastructureModel.ChangeTraceRoad(e), !0)
        }
        static async RequestInfrManualCancelTraceRoadRequest() {
            var e = Protocol_1.Aki.Protocol.YQm.create(),
                e = await Net_1.Net.CallAsync(20116, e);
            return !ControllerHolder_1.ControllerHolder.ErrorCodeController.CheckErrorCode(e, 18460) && (
                ModelManager_1.ModelManager.InfrastructureModel.ChangeTraceRoad(0), EventSystem_1.EventSystem
                .Emit(EventDefine_1.EEventName.InfrastructureTraceRoadUpdate), !0)
        }
        static async RequestInfrastructureFireNotice() {
            var e = Protocol_1.Aki.Protocol.y3m.create(),
                e = await Net_1.Net.CallAsync(18967, e);
            return EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.InfrastructureRoadNoticeUpdate, e?.V3m
                ?.map(e => ({
                    RoadId: e.N3m,
                    PasserId: e.n4m,
                    GiftCount: e.s4m,
                    CreateTime: e.aws
                })) ?? []), e
        }
        static async RequestInfrArchiveReadRequest(e) {
            var r = Protocol_1.Aki.Protocol.JQm.create(),
                r = (r.tKm = e, await Net_1.Net.CallAsync(23952, r));
            return !ControllerHolder_1.ControllerHolder.ErrorCodeController.CheckErrorCode(r, 24062) && (
                ModelManager_1.ModelManager.InfrastructureModel.SetArchiveRead(e), EventSystem_1.EventSystem
                .Emit(EventDefine_1.EEventName.InfrastructureArchiveReadUpdate), !0)
        }
        static async RequestInfrLimitTaskRewardRequest(e, r) {
            var t = Protocol_1.Aki.Protocol.D3m.create(),
                r = (t.gps = r, await Net_1.Net.CallAsync(19208, t));
            return !ControllerHolder_1.ControllerHolder.ErrorCodeController.CheckErrorCode(r, 28567)
        }
        static OpenMaterialDelivery(e, r, t, a) {
            e = {
                DeliveryType: e,
                RoadId: r,
                ActionId: t,
                OpenSource: a
            };
            ModelManager_1.ModelManager.InfrastructureModel.SetInteractingRoadId(r), UiManager_1.UiManager.OpenView(
                "InfrMaterialsDeliveryView", e)
        }
        static async OpenInfrastructureMainView(e) {
            return await ModelManager_1.ModelManager.InfrastructureModel.CreateLoadingPanel()
                .CreateThenShowByResourceIdAsync("UiView_ActivityInfrastructureLoading", UiLayer_1.UiLayer
                    .GetLayerRootUiItem(UiLayerType_1.ELayerType.CG)), UiManager_1.UiManager.OpenViewAsync(
                    "InfrastructureMainView", e)
        }
        OnShowActivityFirstUnlockView(e) {
            UiManager_1.UiManager.OpenView("InfrOpeningTipsView")
        }
    }(exports.InfrastructureController = InfrastructureController)
    .LKm = e => {
        ModelManager_1.ModelManager.InfrastructureModel.SetFireShopCoinData(e)
    }, InfrastructureController.dig = e => {
        ModelManager_1.ModelManager.InfrastructureModel.UpdateActivityTaskData(e)
    }, InfrastructureController.z4m = e => {
        ModelManager_1.ModelManager.InfrastructureModel.AddFireLevel(e), EventSystem_1.EventSystem.Emit(EventDefine_1
            .EEventName.InfrastructureFireExpAdd, e.H3m)
    }, InfrastructureController.J4m = e => {
        ModelManager_1.ModelManager.InfrastructureModel.SetFireData(e.j3m)
    }, InfrastructureController.Z4m = e => {
        ModelManager_1.ModelManager.InfrastructureModel.SetRoadData(e.$3m)
    }, InfrastructureController.t5m = e => {
        ModelManager_1.ModelManager.InfrastructureModel.SetArchiveTaskData(e.W3m), ModelManager_1.ModelManager
            .InfrastructureModel.SetPhoneTaskData(e.Q3m);
        e = ModelManager_1.ModelManager.InfrastructureModel.GetActivityData();
        e && EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.RefreshCommonActivityRedDot, e.Id)
    };
//# sourceMappingURL=InfrastructureController.js.map
