"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.PinballRoleView = void 0;
const UE = require("ue"),
    Log_1 = require("../../../../../../../Core/Common/Log"),
    EventDefine_1 = require("../../../../../../Common/Event/EventDefine"),
    EventSystem_1 = require("../../../../../../Common/Event/EventSystem"),
    ModelManager_1 = require("../../../../../../Manager/ModelManager"),
    UiViewBase_1 = require("../../../../../../Ui/Base/UiViewBase"),
    PopupCaptionItem_1 = require("../../../../../../Ui/Common/PopupCaptionItem"),
    UiManager_1 = require("../../../../../../Ui/UiManager"),
    TabViewComponent_1 = require("../../../../../Common/TabComponent/TabViewComponent"),
    LoopScrollView_1 = require("../../../../../Util/ScrollView/LoopScrollView"),
    ActivityControllerHolder_1 = require("../../../../ActivityControllerHolder"),
    PinballRoleSpineItem_1 = require("../PinballRoleSpineItem"),
    PinballRoleHeadItem_1 = require("./PinballRoleHeadItem"),
    PinballRoleViewProxy_1 = require("./PinballRoleViewProxy");
class PinballRoleView extends UiViewBase_1.UiViewBase {
    constructor() {
        super(...arguments), this.Proxy = void 0, this.fVl = -1, this.GOC = [], this.RoleSpineItem = void 0, this.FOC = void 0, this.lqe = void 0, this.TabViewComponent = void 0, this.NOC = [], this.VOC = [], this.xhC = () => {
            var e;
            this.Proxy && (e = {
                ActivityData: this.Proxy.GetActivityData(),
                SelectedRoleId: this.Proxy.GetSelectedRoleId(),
                RoleDataList: this.Proxy.GetRoleDataList(),
                FormationRoleIds: this.Opp()?.FormationRoleIds,
                OnSelectConfirm: this.B6C
            }, UiManager_1.UiManager.OpenView("PinballRoleSelectView", e))
        }, this.B6C = e => {
            this.QOC(e)
        }, this.bqC = () => {
            var e = new PinballRoleHeadItem_1.PinballRoleHeadItem;
            return e.OnSelectCallBack = this.HOC, e
        }, this.HOC = e => {
            this.slo(e.RoleConfig.Id)
        }, this.jOC = () => {
            this.XN(1)
        }, this.$OC = () => {
            this.XN(0)
        }, this.LOC = (e, i, t) => {
            i === this.Proxy.GetSelectedRoleId() && this.UiViewSequence?.PlayOrReplaySequenceByName("LevelUp")
        }, this.AMo = () => {
            this.CloseMe()
        }
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIItem],
            [1, UE.UILoopScrollViewComponent],
            [2, UE.UIItem],
            [3, UE.UIButtonComponent],
            [4, UE.UIExtendToggle],
            [5, UE.UIExtendToggle],
            [6, UE.UIItem],
            [7, UE.UIItem],
            [8, UE.UIItem]
        ], this.BtnBindInfo = [
            [3, this.xhC],
            [4, this.jOC],
            [5, this.$OC]
        ]
    }
    async OnBeforeStartAsync() {
        this.Proxy = new PinballRoleViewProxy_1.PinballRoleViewProxy;
        var e = ModelManager_1.ModelManager.PinballModel.ActivityData;
        e ? (this.Proxy.SetActivityData(e), this.Proxy.BuildRoleDataList(this.Opp()?.FormationRoleIds), this.FOC = new LoopScrollView_1.LoopScrollView(this.GetLoopScrollViewComponent(1), this.GetItem(2).GetOwner(), this.bqC), this.RoleSpineItem = new PinballRoleSpineItem_1.PinballRoleSpineItem, this.lqe = new PopupCaptionItem_1.PopupCaptionItem, this.TabViewComponent = new TabViewComponent_1.TabViewComponent(this.GetItem(7)), this.NOC.push(this.GetExtendToggle(5)), this.NOC.push(this.GetExtendToggle(4)), this.VOC.push("PinballRoleAttributeTabView"), this.VOC.push("PinballRoleWeaponTabView"), await Promise.all([this.lqe.CreateThenShowByActorAsync(this.GetItem(0).GetOwner()), this.RoleSpineItem.CreateThenShowByActorAsync(this.GetItem(6).GetOwner())]), e = e.Id, e = ModelManager_1.ModelManager.PinballModel.GetRoleLevelUpCostItemId(e), this.lqe.SetCurrencyItemResourceId("UiItem_CostBtn"), await this.lqe.SetCurrencyItemList([e]), this.lqe.SetCloseCallBack(this.AMo)) : Log_1.Log.CheckError() && Log_1.Log.Error("Pinball", 43, "[PinballRoleView] 不存在的活动数据")
    }
    OnBeforeShow() {
        var e; - 1 === this.fVl ? this.XN(0) : (e = this.TabViewComponent.GetCurrentTabView()) && e.RefreshView(), this.GetItem(8)?.SetUIActive(ModelManager_1.ModelManager.PinballModel.GetWeaponRedDot(this.Proxy.GetActivityData().Id, this.Proxy.GetSelectedRoleId()))
    }
    async OnBeforeShowAsyncImplementImplement() {
        this.WOC(), this.KOC(), await Promise.all([this.FOC.RefreshByDataAsync(this.GOC), this.RoleSpineItem.RefreshRoleAsync(this.Proxy.GetSelectedRoleId())]), this.FOC.ScrollToGridIndex(this.Proxy.GetSelectedRoleIndex())
    }
    OnAddEventListener() {
        EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnPinballRoleLevelUp, this.LOC)
    }
    OnRemoveEventListener() {
        EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnPinballRoleLevelUp, this.LOC)
    }
    WOC() {
        if (this.Proxy) {
            this.GOC.length = 0;
            var e = this.Proxy.GetSelectedRoleId();
            for (const t of this.Proxy.GetRoleDataList()) {
                var i = {
                    RoleConfig: t.GetConfig(),
                    IsSelected: t.GetId() === e,
                    IsLocked: t.IsLocked(),
                    IsTrail: !1,
                    NeedRedDot: !0
                };
                this.GOC.push(i)
            }
        }
    }
    KOC() {
        var e;
        this.Proxy && 0 !== this.GOC.length && 0 === this.Proxy.GetSelectedRoleId() && (e = this.Opp()?.RoleId ?? this.GOC[0].RoleConfig.Id, this.QOC(e))
    }
    QOC(e) {
        this.XOC(), this.Proxy.SetSelectedRoleDataById(e), this.GOC[this.Proxy.GetSelectedRoleIndex()].IsSelected = !0, ActivityControllerHolder_1.ActivityControllerHolder.PinballController?.CheckToSetRoleRedDotAsRead(this.Proxy.GetActivityData().Id, e), this.GetItem(8)?.SetUIActive(ModelManager_1.ModelManager.PinballModel.GetWeaponRedDot(this.Proxy.GetActivityData().Id, e))
    }
    XOC() {
        !this.Proxy || this.Proxy.GetSelectedRoleIndex() < 0 || this.Proxy.GetSelectedRoleIndex() >= this.GOC.length || (this.GOC[this.Proxy.GetSelectedRoleIndex()].IsSelected = !1)
    }
    slo(e) {
        var i;
        this.Proxy && (i = this.Proxy.GetSelectedRoleIndex(), this.QOC(e), this.FOC.RefreshGridProxy(i), this.FOC.RefreshGridProxy(this.Proxy.GetSelectedRoleIndex()), this.RoleSpineItem.RefreshRole(this.Proxy.GetSelectedRoleId()), e = this.TabViewComponent.GetCurrentTabView()) && e.RefreshByRoleChange()
    }
    XN(e) {
        var i;
        e !== this.fVl && (i = this.fVl, this.fVl = e, -1 !== i && this.NOC[i].SetToggleState(0), this.NOC[e].SetToggleState(1), this.TabViewComponent.ToggleCallBack(this.Proxy.GetSelectedRoleIndex(), this.VOC[e], void 0, this.Proxy))
    }
    Opp() {
        return this.OpenParam
    }
}
exports.PinballRoleView = PinballRoleView;
//# sourceMappingURL=PinballRoleView.js.map