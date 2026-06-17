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
        super(...arguments), this.Proxy = void 0, this.fVl = -1, this.r5C = [], this.RoleSpineItem = void 0,
            this.o5C = void 0, this.lqe = void 0, this.TabViewComponent = void 0, this.n5C = [], this.s5C = [],
            this.jlC = () => {
                var e;
                this.Proxy && (e = {
                    ActivityData: this.Proxy.GetActivityData(),
                    SelectedRoleId: this.Proxy.GetSelectedRoleId(),
                    RoleDataList: this.Proxy.GetRoleDataList(),
                    FormationRoleIds: this.TYp()
                        ?.FormationRoleIds,
                    OnSelectConfirm: this.T$C
                }, UiManager_1.UiManager.OpenView("PinballRoleSelectView", e))
            }, this.T$C = e => {
                this.d5C(e)
            }, this.a5C = () => {
                var e = new PinballRoleHeadItem_1.PinballRoleHeadItem;
                return e.OnSelectCallBack = this.h5C, e
            }, this.h5C = e => {
                this.slo(e.RoleConfig.Id)
            }, this.l5C = () => {
                this.XN(1)
            }, this._5C = () => {
                this.XN(0)
            }, this.$4C = (e, i, t) => {
                i === this.Proxy.GetSelectedRoleId() && this.UiViewSequence?.PlayOrReplaySequenceByName(
                    "LevelUp")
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
            [3, this.jlC],
            [4, this.l5C],
            [5, this._5C]
        ]
    }
    async OnBeforeStartAsync() {
        this.Proxy = new PinballRoleViewProxy_1.PinballRoleViewProxy;
        var e = ModelManager_1.ModelManager.PinballModel.ActivityData;
        e ? (this.Proxy.SetActivityData(e), this.Proxy.BuildRoleDataList(this.TYp()
                    ?.FormationRoleIds), this.o5C = new LoopScrollView_1.LoopScrollView(this
                    .GetLoopScrollViewComponent(1), this.GetItem(2)
                    .GetOwner(), this.a5C), this.RoleSpineItem = new PinballRoleSpineItem_1
                .PinballRoleSpineItem, this.lqe = new PopupCaptionItem_1.PopupCaptionItem, this
                .TabViewComponent = new TabViewComponent_1.TabViewComponent(this.GetItem(7)), this.n5C.push(this
                    .GetExtendToggle(5)), this.n5C.push(this.GetExtendToggle(4)), this.s5C.push(
                    "PinballRoleAttributeTabView"), this.s5C.push("PinballRoleWeaponTabView"), await Promise
                .all([this.lqe.CreateThenShowByActorAsync(this.GetItem(0)
                    .GetOwner()), this.RoleSpineItem.CreateThenShowByActorAsync(this.GetItem(6)
                    .GetOwner())]), e = e.Id, e = ModelManager_1.ModelManager.PinballModel
                .GetRoleLevelUpCostItemId(e), this.lqe.SetCurrencyItemResourceId("UiItem_CostBtn"), await this
                .lqe.SetCurrencyItemList([e]), this.lqe.SetCloseCallBack(this.AMo)) : Log_1.Log.CheckError() &&
            Log_1.Log.Error("Pinball", 43, "[PinballRoleView] 不存在的活动数据")
    }
    OnBeforeShow() {
        var e; - 1 === this.fVl ? this.XN(0) : (e = this.TabViewComponent.GetCurrentTabView()) && e
            .RefreshView(), this.GetItem(8)
            ?.SetUIActive(ModelManager_1.ModelManager.PinballModel.GetWeaponRedDot(this.Proxy.GetActivityData()
                .Id, this.Proxy.GetSelectedRoleId()))
    }
    async OnBeforeShowAsyncImplementImplement() {
        this.u5C(), this.c5C(), await Promise.all([this.o5C.RefreshByDataAsync(this.r5C), this.RoleSpineItem
            .RefreshRoleAsync(this.Proxy.GetSelectedRoleId())
        ]), this.o5C.ScrollToGridIndex(this.Proxy.GetSelectedRoleIndex())
    }
    OnAddEventListener() {
        EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnPinballRoleLevelUp, this.$4C)
    }
    OnRemoveEventListener() {
        EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnPinballRoleLevelUp, this.$4C)
    }
    u5C() {
        if (this.Proxy) {
            this.r5C.length = 0;
            var e = this.Proxy.GetSelectedRoleId();
            for (const t of this.Proxy.GetRoleDataList()) {
                var i = {
                    RoleConfig: t.GetConfig(),
                    IsSelected: t.GetId() === e,
                    IsLocked: t.IsLocked(),
                    IsTrail: !1,
                    NeedRedDot: !0
                };
                this.r5C.push(i)
            }
        }
    }
    c5C() {
        var e;
        this.Proxy && 0 !== this.r5C.length && 0 === this.Proxy.GetSelectedRoleId() && (e = this.TYp()
            ?.RoleId ?? this.r5C[0].RoleConfig.Id, this.d5C(e))
    }
    d5C(e) {
        this.m5C(), this.Proxy.SetSelectedRoleDataById(e), this.r5C[this.Proxy.GetSelectedRoleIndex()]
            .IsSelected = !0, ActivityControllerHolder_1.ActivityControllerHolder.PinballController
            ?.CheckToSetRoleRedDotAsRead(this.Proxy.GetActivityData()
                .Id, e), this.GetItem(8)
            ?.SetUIActive(ModelManager_1.ModelManager.PinballModel.GetWeaponRedDot(this.Proxy.GetActivityData()
                .Id, e))
    }
    m5C() {
        !this.Proxy || this.Proxy.GetSelectedRoleIndex() < 0 || this.Proxy.GetSelectedRoleIndex() >= this.r5C
            .length || (this.r5C[this.Proxy.GetSelectedRoleIndex()].IsSelected = !1)
    }
    slo(e) {
        var i;
        this.Proxy && (i = this.Proxy.GetSelectedRoleIndex(), this.d5C(e), this.o5C.RefreshGridProxy(i), this
                .o5C.RefreshGridProxy(this.Proxy.GetSelectedRoleIndex()), this.RoleSpineItem.RefreshRole(this
                    .Proxy.GetSelectedRoleId()), e = this.TabViewComponent.GetCurrentTabView()) && e
            .RefreshByRoleChange()
    }
    XN(e) {
        var i;
        e !== this.fVl && (i = this.fVl, this.fVl = e, -1 !== i && this.n5C[i].SetToggleState(0), this.n5C[e]
            .SetToggleState(1), this.TabViewComponent.ToggleCallBack(this.Proxy.GetSelectedRoleIndex(), this
                .s5C[e], void 0, this.Proxy))
    }
    TYp() {
        return this.OpenParam
    }
}
exports.PinballRoleView = PinballRoleView;
//# sourceMappingURL=PinballRoleView.js.map
