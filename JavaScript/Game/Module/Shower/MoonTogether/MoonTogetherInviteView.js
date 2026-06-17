"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.MoonTogetherInviteView = void 0;
const UE = require("ue"),
    Info_1 = require("../../../../Core/Common/Info"),
    TimerSystem_1 = require("../../../../Core/Timer/TimerSystem"),
    Vector2D_1 = require("../../../../Core/Utils/Math/Vector2D"),
    EventDefine_1 = require("../../../Common/Event/EventDefine"),
    EventSystem_1 = require("../../../Common/Event/EventSystem"),
    ConfigManager_1 = require("../../../Manager/ConfigManager"),
    ModelManager_1 = require("../../../Manager/ModelManager"),
    UiViewBase_1 = require("../../../Ui/Base/UiViewBase"),
    PopupCaptionItem_1 = require("../../../Ui/Common/PopupCaptionItem"),
    UiManager_1 = require("../../../Ui/UiManager"),
    HudUnitUtils_1 = require("../../HudUnit/Utils/HudUnitUtils"),
    AreaSwitchGroupItem_1 = require("../../MotorcycleTogether/Components/AreaSwitchGroupItem"),
    MotorcycleTogetherRoleItem_1 = require("../../MotorcycleTogether/Components/MotorcycleTogetherRoleItem"),
    UiNavigationNewController_1 = require("../../UiNavigation/New/UiNavigationNewController"),
    LguiUtil_1 = require("../../Util/LguiUtil"),
    LoopScrollView_1 = require("../../Util/ScrollView/LoopScrollView"),
    MoonTogetherRoleItem_1 = require("./MoonTogetherRoleItem");
class MoonTogetherInviteView extends UiViewBase_1.UiViewBase {
    constructor() {
        super(...arguments), this.lqe = void 0, this.paf = void 0, this.Flo = void 0, this.x3_ = void 0, this
            .zo_ = 0, this.l7i = e => {
                "MoonTogetherInviteView" === e.ViewName && TimerSystem_1.TimerSystem.Next(() => {
                    this.DXp()
                })
            }, this.I2i = () => {
                var e = new MotorcycleTogetherRoleItem_1.MotorcycleTogetherRoleItem;
                return e.OnClickToggleCallBack = this.tbl, e.IsToggleSelectOn = this.yaf, e
            }, this.tbl = (e, t, i) => {
                this.Flo.DeselectCurrentGridProxy(), e ? (this.zo_ = t, this.Flo.SelectGridProxy(i, !1),
                        ModelManager_1.ModelManager.MoonTogetherModel.InviteRole(t)) : (this.zo_ = 0,
                        ModelManager_1.ModelManager.MoonTogetherModel.InviteRole(0)), this.Flo
                    .RefreshAllGridProxies(), this.Saf()
            }, this.yaf = e => this.zo_ === e, this.vaf = e => {
                this.HLu(e)
            }, this.DSi = () => {
                UiManager_1.UiManager.CloseAndOpenView("MoonTogetherInviteView", "MoonTogetherMainView")
            }, this.lLp = () => {
                ModelManager_1.ModelManager.MoonTogetherModel.SendAndSave(), UiManager_1.UiManager
                    .CloseAndOpenView("MoonTogetherInviteView", "MoonTogetherMainView")
            }
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIItem],
            [1, UE.UIItem],
            [2, UE.UIItem],
            [3, UE.UILoopScrollViewComponent],
            [4, UE.UIItem],
            [5, UE.UIButtonComponent],
            [6, UE.UIButtonComponent],
            [7, UE.UIItem],
            [8, UE.UIText]
        ], this.BtnBindInfo = [
            [5, this.DSi],
            [6, this.lLp]
        ]
    }
    OnAddEventListener() {
        EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnUiBlendInTimeCameraFinished, this.l7i)
    }
    OnRemoveEventListener() {
        EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnUiBlendInTimeCameraFinished, this.l7i)
    }
    async OnBeforeStartAsync() {
        var e = this.GetItem(0);
        this.lqe = new PopupCaptionItem_1.PopupCaptionItem, await this.lqe?.CreateThenShowByActorAsync(e
                .GetOwner()), this.lqe?.SetCloseCallBack(this.DSi), this.paf = new AreaSwitchGroupItem_1
            .AreaSwitchGroupItem, this.paf.OnSwitchCallBack = this.vaf, await this.paf
            .CreateThenShowByActorAsync(this.GetItem(1)
                .GetOwner()), this.x3_ = new MoonTogetherRoleItem_1.MoonTogetherRoleItem, await this.x3_
            .CreateThenShowByActorAsync(this.GetItem(7)
                .GetOwner()), this.Flo = new LoopScrollView_1.LoopScrollView(this.GetLoopScrollViewComponent(3),
                this.GetItem(4)
                .GetOwner(), this.I2i, !0), this.fA_(), this.x3_.SetUiActive(!1)
    }
    DXp() {
        let e = 0;
        this.OpenParam ? (e = this.OpenParam[0], ModelManager_1.ModelManager.MoonTogetherModel.HandleEntityId =
            e) : e = ModelManager_1.ModelManager.MoonTogetherModel.HandleEntityId;
        var t, i = new Array,
            i = (ModelManager_1.ModelManager.CreatureModel.GetEntitiesWithPbDataId(e, i), i[0]?.Entity);
        i && (i = i.GetComponent(1)
            .ActorLocation, t = new Vector2D_1.Vector2D, HudUnitUtils_1.HudUnitUtils.PositionUtil
            .ProjectWorldToScreen(i, t)) && (this.x3_.SetUiActive(!0), this.x3_.GetRootItem()
            .SetAnchorOffset(t.ToUeVector2D()))
    }
    fA_() {
        var e, t = [...ConfigManager_1.ConfigManager.MoonTogetherConfig?.GetRoleAreaList() ?? []].sort((e,
            t) => {
                var i = ModelManager_1.ModelManager.MoonTogetherModel.IsLinkageRegion(e.Id) ? 0 : 1,
                    o = ModelManager_1.ModelManager.MoonTogetherModel.IsLinkageRegion(t.Id) ? 0 : 1;
                return i != o ? i - o : e.SortId - t.SortId
            })
            .map(e => e.Id);
        this.zo_ = ModelManager_1.ModelManager.ShipTogetherModel.RiderSharingRoleId, this.x3_?.RefreshRoleInfo(
            this.zo_);
        let i = 0;
        0 !== this.zo_ && (e = ConfigManager_1.ConfigManager.MoonTogetherConfig?.GetVehicleRidingRolesById(this
            .zo_)) && (i = e.RegionId), this.paf.RefreshAreaList(t, i)
    }
    HLu(e) {
        var t, i = ModelManager_1.ModelManager.RoleModel.GetRoleList();
        const o = [];
        for (const n of i) ModelManager_1.ModelManager.RoleModel.IsMainRole(n.GetRoleId()) || (t =
                ConfigManager_1.ConfigManager.MoonTogetherConfig?.GetVehicleRidingRolesById(n.GetRoleId())) && t
            .RegionId === e && o.push(n);
        o.sort((e, t) => {
            var i = e.GetFavorData()
                .GetFavorLevel(),
                o = t.GetFavorData()
                .GetFavorLevel();
            return i !== o ? o - i : e.GetRoleId() - t.GetRoleId()
        });
        var i = 0 !== o.length,
            r = (this.GetItem(2)
                .SetUIActive(!i), this.GetLoopScrollViewComponent(3));
        r.RootUIComp.SetUIActive(i), i && (r.StopMovement(), this.Flo.RefreshByData(o, !1, () => {
            var e;
            this.zo_ <= 0 || (e = o.findIndex(e => e.GetRoleId() === this.zo_)) < 0 ? this.Flo
                .ScrollToGridIndex(0) : (this.Flo.ScrollToGridIndexLater(e), this.Flo
                    .DeselectCurrentGridProxy(), this.Flo.SelectGridProxy(e, !1), Info_1.Info
                    .IsInGamepad() && (e = this.Flo.UnsafeGetGridProxy(e)
                        ?.GetToggleRootItem()) && UiNavigationNewController_1
                    .UiNavigationNewController.SetNavigationFocusForView(e, !0))
        }, !0)), this.Saf()
    }
    Saf() {
        var e = 0 !== this.zo_;
        LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(8), e ? "MoonTogether_Invite" : "MoonTogether_Solo"),
            this.x3_?.RefreshRoleInfo(this.zo_)
    }
}
exports.MoonTogetherInviteView = MoonTogetherInviteView;
//# sourceMappingURL=MoonTogetherInviteView.js.map
