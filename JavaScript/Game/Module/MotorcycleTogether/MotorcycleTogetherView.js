"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.MotorcycleTogetherView = void 0;
const UE = require("ue"),
    CustomPromise_1 = require("../../../Core/Common/CustomPromise"),
    MotorRoleCategoryAll_1 = require("../../../Core/Define/ConfigQuery/MotorRoleCategoryAll"),
    VehicleRidingRolesById_1 = require("../../../Core/Define/ConfigQuery/VehicleRidingRolesById"),
    TimerSystem_1 = require("../../../Core/Timer/TimerSystem"),
    MathUtils_1 = require("../../../Core/Utils/MathUtils"),
    EventDefine_1 = require("../../Common/Event/EventDefine"),
    EventSystem_1 = require("../../Common/Event/EventSystem"),
    ControllerHolder_1 = require("../../Manager/ControllerHolder"),
    ModelManager_1 = require("../../Manager/ModelManager"),
    UiViewBase_1 = require("../../Ui/Base/UiViewBase"),
    PopupCaptionItem_1 = require("../../Ui/Common/PopupCaptionItem"),
    ButtonItem_1 = require("../Common/Button/ButtonItem"),
    LoopScrollView_1 = require("../Util/ScrollView/LoopScrollView"),
    AreaSwitchGroupItem_1 = require("./Components/AreaSwitchGroupItem"),
    MotorcycleTogetherRoleItem_1 = require("./Components/MotorcycleTogetherRoleItem");
class MotorcycleTogetherView extends UiViewBase_1.UiViewBase {
    constructor() {
        super(...arguments), this.lqe = void 0, this.paf = void 0, this.Flo = void 0, this.DLu = void 0, this
            .zo_ = 0, this.S0f = void 0, this.vaf = e => {
                this.HLu(e)
            }, this.I2i = () => {
                var e = new MotorcycleTogetherRoleItem_1.MotorcycleTogetherRoleItem;
                return e.OnClickToggleCallBack = this.tbl, e.IsToggleSelectOn = this.yaf, e
            }, this.tbl = (e, t, i) => {
                this.Flo.DeselectCurrentGridProxy(), e ? (this.zo_ = t, this.Flo.SelectGridProxy(i, !1)) : this
                    .zo_ = 0, this.Saf()
            }, this.yaf = e => this.zo_ === e, this.L3e = () => {
                var e;
                ModelManager_1.ModelManager.ShipTogetherModel.IsInMovieRideSharingMode && (e = ModelManager_1
                    .ModelManager.ShipTogetherModel.RiderSharingRoleId, 0 !== this.zo_ && this.zo_ !== e ?
                    EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.OnChangeRideSharingPassenger,
                        this.zo_, 1) : 0 === this.zo_ && 0 !== e && EventSystem_1.EventSystem.Emit(
                        EventDefine_1.EEventName.OnRemoveRideSharingPassenger, -1, -1), this.CloseMe())
            }, this.DSi = () => {
                ModelManager_1.ModelManager.ShipTogetherModel?.RiderSharingState && ModelManager_1.ModelManager
                    .ShipTogetherModel.IsInMovieRideSharingMode && void 0 === this.S0f && this.M0f()
            }, this.s0f = (e, t) => {
                this.S0f?.SetResult(), this.S0f = void 0, e || this.CloseMe()
            }
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIItem],
            [1, UE.UIItem],
            [2, UE.UILoopScrollViewComponent],
            [3, UE.UIItem],
            [4, UE.UIButtonComponent],
            [5, UE.UIButtonComponent],
            [6, UE.UIItem]
        ], this.BtnBindInfo = [
            [5, this.DSi]
        ]
    }
    async OnBeforeStartAsync() {
        this.lqe = new PopupCaptionItem_1.PopupCaptionItem, await this.lqe.CreateThenShowByActorAsync(this
                .GetItem(0)
                .GetOwner()), this.lqe.SetCloseCallBack(() => {
                this.CloseMe()
            }), this.Flo = new LoopScrollView_1.LoopScrollView(this.GetLoopScrollViewComponent(2), this.GetItem(
                    3)
                .GetOwner(), this.I2i, !0), this.paf = new AreaSwitchGroupItem_1.AreaSwitchGroupItem, this.paf
            .OnSwitchCallBack = this.vaf, await this.paf.CreateThenShowByActorAsync(this.GetItem(1)
                .GetOwner()), this.DLu = new ButtonItem_1.ButtonItem, await this.DLu.CreateThenShowByActorAsync(
                this.GetButton(4)
                .GetOwner()), this.DLu.SetFunction(this.L3e), this.fA_()
    }
    fA_() {
        var e, t = [...MotorRoleCategoryAll_1.configMotorRoleCategoryAll.GetConfigList() ?? []].sort((e, t) => e
                .SortId - t.SortId)
            .map(e => e.Id);
        this.zo_ = ModelManager_1.ModelManager.ShipTogetherModel.RiderSharingRoleId;
        let i = 0;
        0 !== this.zo_ && (e = VehicleRidingRolesById_1.configVehicleRidingRolesById.GetConfig(this.zo_)) && (
            i = e.RegionId), this.paf.RefreshAreaList(t, i)
    }
    OnBeforeShow() {}
    OnAddEventListener() {
        EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnMovieMotorRideSharingModeChangeResponse, this
            .s0f)
    }
    OnRemoveEventListener() {
        EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnMovieMotorRideSharingModeChangeResponse,
            this.s0f)
    }
    HLu(e) {
        var t, i = ModelManager_1.ModelManager.RoleModel.GetRoleList();
        const o = [];
        for (const s of i) ModelManager_1.ModelManager.RoleModel.IsMainRole(s.GetRoleId()) || (t =
                VehicleRidingRolesById_1.configVehicleRidingRolesById.GetConfig(s.GetRoleId())) && t
            .RegionId === e && o.push(s);
        o.sort((e, t) => {
            var i = e.GetFavorData()
                .GetFavorLevel(),
                o = t.GetFavorData()
                .GetFavorLevel();
            return i !== o ? o - i : e.GetRoleId() - t.GetRoleId()
        });
        var i = 0 !== o.length,
            r = (this.GetItem(6)
                .SetUIActive(!i), this.GetLoopScrollViewComponent(2));
        r.RootUIComp.SetUIActive(i), i && (r.StopMovement(), this.Flo.RefreshByData(o, !1, () => {
            var e;
            this.zo_ <= 0 || (e = o.findIndex(e => e.GetRoleId() === this.zo_)) < 0 ? this.Flo
                .ScrollToGridIndex(0) : (this.Flo.ScrollToGridIndex(e), this.Flo
                    .DeselectCurrentGridProxy(), this.Flo.SelectGridProxy(e, !1))
        }, !0)), this.Saf()
    }
    Saf() {
        var e = 0 !== this.zo_;
        this.DLu.SetLocalTextNew(e ? "MotorSharingRide_Button01" : "MotorSharingRide_Button02")
    }
    async M0f() {
        await ControllerHolder_1.ControllerHolder.LevelLoadingController.WaitOpenLoading(0, 3,
                "ExitRideShareMode", ModelManager_1.ModelManager.ShipTogetherModel
                ?.MotorSharingRideBlackScreenLoad), ModelManager_1.ModelManager.ShipTogetherModel
            ?.RiderSharingState && (this.S0f = new CustomPromise_1.CustomPromise, EventSystem_1.EventSystem
                .Emit(EventDefine_1.EEventName.OnMovieMotorRideSharingModeChangeRequest, !1, !1), await this.S0f
                .Promise, await TimerSystem_1.GameplayTimerSystem.Wait(ModelManager_1.ModelManager
                    .ShipTogetherModel.MotorSharingRideBlackScreenQuit * MathUtils_1.MathUtils
                    .SecondToMillisecond)), ControllerHolder_1.ControllerHolder.LevelLoadingController
            .CloseLoading(0, "ExitRideShareMode")
    }
}
exports.MotorcycleTogetherView = MotorcycleTogetherView;
//# sourceMappingURL=MotorcycleTogetherView.js.map
