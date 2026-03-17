"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.PhantomBatchConfirmPopupView = void 0;
const UE = require("ue"),
    EventDefine_1 = require("../../../../../Common/Event/EventDefine"),
    EventSystem_1 = require("../../../../../Common/Event/EventSystem"),
    ControllerHolder_1 = require("../../../../../Manager/ControllerHolder"),
    ModelManager_1 = require("../../../../../Manager/ModelManager"),
    UiViewBase_1 = require("../../../../../Ui/Base/UiViewBase"),
    LguiUtil_1 = require("../../../../Util/LguiUtil"),
    LoopScrollView_1 = require("../../../../Util/ScrollView/LoopScrollView"),
    ButtonItem_1 = require("../../../Button/ButtonItem"),
    LoopScrollMediumItemGrid_1 = require("../../../MediumItemGrid/LoopScrollMediumItemGrid");
class PhantomBatchConfirmPopupView extends UiViewBase_1.UiViewBase {
    constructor() {
        super(...arguments), this.vVt = void 0, this.hRa = void 0, this.ZAt = void 0, this.C0t = void 0, this.I3a = t => {
            for (let e = 0; e < this.C0t.PhantomUniqueIdList.length; e++)
                if (t === this.C0t.PhantomUniqueIdList[e]) return void this.vVt.RefreshGridProxy(e)
        }, this.GGu = e => {
            var t = new Set(e);
            for (let e = 0; e < this.C0t.PhantomUniqueIdList.length; e++) {
                var i = this.C0t.PhantomUniqueIdList[e];
                t.has(i) && this.vVt.RefreshGridProxy(e)
            }
        }, this.K3e = () => {
            var e = new PhantomConfirmMediumItemGrid;
            return e.SetUseFixedAsync(!0), e
        }, this.rki = () => {
            this.C0t?.OnCancel?.(), this.CloseMe()
        }, this.p5t = () => {
            this.C0t?.OnConfirm?.(), this.CloseMe()
        }
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIText],
            [1, UE.UIText],
            [2, UE.UILoopScrollViewComponent],
            [3, UE.UIItem],
            [4, UE.UIItem],
            [5, UE.UIItem],
            [6, UE.UIText]
        ]
    }
    async OnBeforeStartAsync() {
        var e = [];
        this.hRa = new ButtonItem_1.ButtonItem, e.push(this.hRa.CreateThenShowByActorAsync(this.GetItem(4).GetOwner())), this.ZAt = new ButtonItem_1.ButtonItem, e.push(this.ZAt.CreateThenShowByActorAsync(this.GetItem(5).GetOwner())), await Promise.all(e)
    }
    OnStart() {
        this.C0t = this.OpenParam, this.vVt = new LoopScrollView_1.LoopScrollView(this.GetLoopScrollViewComponent(2), this.GetItem(3).GetOwner(), this.K3e), this.hRa?.SetFunction(this.rki), this.hRa?.SetShowText(this.C0t.LeftTxtKey), this.ZAt?.SetFunction(this.p5t), this.ZAt?.SetShowText(this.C0t.RightTxtKey), this.Og()
    }
    OnAddEventListener() {
        EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnItemFuncValueChange, this.I3a), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnItemFuncValueBatchChange, this.GGu)
    }
    OnRemoveEventListener() {
        EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnItemFuncValueChange, this.I3a), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnItemFuncValueBatchChange, this.GGu)
    }
    Og() {
        var e;
        this.C0t && ((e = this.GetText(0)) && e.ShowTextNew(this.C0t.Title), (e = this.GetText(1)) && LguiUtil_1.LguiUtil.SetLocalTextNew(e, "PhantomBatchConfirmCount", this.C0t.PhantomUniqueIdList.length), (e = this.GetText(6)) && e.ShowTextNew(this.C0t.SubTitle), this.vVt?.RefreshByData(this.C0t.PhantomUniqueIdList))
    }
}
exports.PhantomBatchConfirmPopupView = PhantomBatchConfirmPopupView;
class PhantomConfirmMediumItemGrid extends LoopScrollMediumItemGrid_1.LoopScrollMediumItemGrid {
    constructor() {
        super(...arguments), this.$8i = void 0
    }
    OnCanExecuteChange() {
        return !1
    }
    OnExtendToggleClicked() {
        ControllerHolder_1.ControllerHolder.ItemController.OpenItemTipsByItemUid(this.$8i.GetUniqueId(), this.$8i.GetConfigId())
    }
    OnRefresh(e, t, i) {
        var s, r = ModelManager_1.ModelManager.InventoryModel,
            o = ModelManager_1.ModelManager.PhantomBattleModel.GetPhantomDataBase(e);
        o && (this.$8i = o, r = r.GetPhantomItemData(e), s = o.GetQuality(), s = {
            Type: 3,
            Data: o,
            ItemConfigId: o.GetConfigId(!0),
            BottomText: "+" + o.GetPhantomLevel().toString(),
            StarLevel: s,
            QualityId: s,
            IsLockVisible: r.GetIsLock(),
            IsDeprecate: r.GetIsDeprecated(),
            IsRedDotVisible: !1,
            IsNewVisible: !1,
            Level: o.GetCost(),
            IsLevelTextUseChangeColor: !0,
            FetterGroupId: o.GetFetterGroupId()
        }, ControllerHolder_1.ControllerHolder.PhantomBattleController.CheckIsEquip(e) && (r = ControllerHolder_1.ControllerHolder.PhantomBattleController.GetEquipRole(e), o = ModelManager_1.ModelManager.PhantomBattleModel.CheckPhantomIsMain(e), s.VisionRoleHeadInfo = {
            RoleConfigId: r,
            VisionUniqueId: e
        }, s.IsMainVisionVisible = o), this.Apply(s))
    }
    GetCurrentData() {
        return this.$8i
    }
}
//# sourceMappingURL=PhantomBatchConfirmPopupView.js.map