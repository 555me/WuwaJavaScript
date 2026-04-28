"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.PinballWeaponDecomposeView = void 0;
const UE = require("ue"),
    Log_1 = require("../../../../../../../Core/Common/Log"),
    Protocol_1 = require("../../../../../../../Core/Define/Net/Protocol"),
    EventDefine_1 = require("../../../../../../Common/Event/EventDefine"),
    EventSystem_1 = require("../../../../../../Common/Event/EventSystem"),
    ConfigManager_1 = require("../../../../../../Manager/ConfigManager"),
    ControllerHolder_1 = require("../../../../../../Manager/ControllerHolder"),
    ModelManager_1 = require("../../../../../../Manager/ModelManager"),
    UiViewBase_1 = require("../../../../../../Ui/Base/UiViewBase"),
    PopupCaptionItem_1 = require("../../../../../../Ui/Common/PopupCaptionItem"),
    UiManager_1 = require("../../../../../../Ui/UiManager"),
    ButtonItem_1 = require("../../../../../Common/Button/ButtonItem"),
    FilterSortEntrance_1 = require("../../../../../Common/FilterSort/FilterSortEntrance"),
    LguiUtil_1 = require("../../../../../Util/LguiUtil"),
    LoopScrollView_1 = require("../../../../../Util/ScrollView/LoopScrollView"),
    ActivityManager_1 = require("../../../../ActivityManager"),
    PinballDefine_1 = require("../../PinballDefine"),
    PinballItemView_1 = require("../Item/PinballItemView"),
    PinballItemWeaponGridView_1 = require("../Item/PinballItemWeaponGridView"),
    PinballWeaponAttrView_1 = require("../Weapon/PinballWeaponAttrView"),
    PinballWeaponTipsTopView_1 = require("../Weapon/PinballWeaponTipsTopView"),
    MAX_SELECT_COUNT = 1e3;
class PinballWeaponDecomposeView extends UiViewBase_1.UiViewBase {
    constructor() {
        super(...arguments), this.N9C = -1, this.gh1 = new Set, this.ypt = void 0, this.Spt = void 0, this.adi = void 0, this.tqC = void 0, this.iqC = [{
            IncId: 0,
            ItemId: PinballDefine_1.PINBALL_CURRENCY_ITEM_ID
        }, 0], this.lqe = void 0, this.bs_ = void 0, this.rqC = void 0, this.oqC = void 0, this.V2e = () => {
            var e = new PinballItemWeaponGridView_1.PinballItemWeaponGridView;
            return e.BindOnExtendToggleClicked(this.V9C), e.BindReduceButtonCallback(this.ReduceFunction), e.BindOnStateChangeCallback(this.AddFunction), e.BindOnCanExecuteChangeCallback(this.OnCanExecuteChange), e.BindFocusFocusListenerDelegate(this.V9C), e
        }, this.FNt = e => {
            this.ypt = e, this.Spt?.RefreshByData(this.ypt, !1, void 0, !0)
        }, this.nqC = e => {
            if (1 === e)
                for (const i of this.ypt) this.lqC(i.IncId, !1) && this._qC(i.IncId);
            else this.U1c();
            this.Spt?.UpdateData(this.ypt), this.Mmi()
        }, this.L1i = () => {
            this.gh1.size <= 0 ? ControllerHolder_1.ControllerHolder.ScrollingTipsController.ShowTipsByTextId("Text_NotEnoughItem_Text") : this.sqC()
        }, this.aqC = (i, e) => {
            e && this.hqC(i), this.Spt?.RefreshGridProxy(this.ypt.findIndex(e => e.IncId === i)), this.Mmi()
        }, this.OnCanExecuteChange = e => {
            e = e.Data.IncId;
            return this.lqC(e, !0)
        }, this.AddFunction = e => {
            var i = e.Data.IncId;
            return this._qC(i), e.View.RefreshReduceBtnComponent(!0), this.Mmi(), !0
        }, this.V9C = e => {
            this.N9C = e.Data.IncId, this.uqC(), this.PlayOrReplaySequence("Switch")
        }, this.ReduceFunction = e => {
            const i = e.Data.IncId;
            return this.hqC(i), e.View.RefreshReduceBtnComponent(!1), this.Spt?.RefreshGridProxy(this.ypt.findIndex(e => e.IncId === i)), this.Mmi(), !0
        }, this.H9C = e => {
            ControllerHolder_1.ControllerHolder.ItemController.OpenItemTipsByItemId(this.iqC[0].ItemId)
        }, this.j9C = e => !1
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIItem],
            [1, UE.UILoopScrollViewComponent],
            [2, UE.UIItem],
            [3, UE.UIItem],
            [4, UE.UIItem],
            [5, UE.UIText],
            [6, UE.UIItem],
            [7, UE.UIItem],
            [8, UE.UIText],
            [9, UE.UIItem],
            [10, UE.UIExtendToggle],
            [11, UE.UIText]
        ], this.BtnBindInfo = [
            [10, this.nqC]
        ]
    }
    async OnBeforeStartAsync() {
        var e = [];
        this.lqe = new PopupCaptionItem_1.PopupCaptionItem, this.lqe.SetCloseCallBack(() => {
            this.CloseMe()
        }), e.push(this.lqe.CreateThenShowByActorAsync(this.GetItem(0).GetOwner())), this.tqC = new PinballItemView_1.PinballItemView, this.tqC.BindOnExtendToggleClicked(this.H9C), this.tqC.BindOnCanExecuteChangeCallback(this.j9C), e.push(this.tqC.CreateThenShowByActorAsync(this.GetItem(7).GetOwner())), this.bs_ = new ButtonItem_1.ButtonItem, this.bs_?.SetFunction(this.L1i), e.push(this.bs_.CreateThenShowByActorAsync(this.GetItem(9).GetOwner())), this.rqC = new PinballWeaponTipsTopView_1.PinballWeaponTipsTopView, e.push(this.rqC.CreateByActorAsync(this.GetItem(4).GetOwner())), this.oqC = new PinballWeaponAttrView_1.PinballWeaponAttrView, e.push(this.oqC.CreateByActorAsync(this.GetItem(6).GetOwner())), await Promise.all(e)
    }
    OnStart() {
        this.ryi(), this.adi = new FilterSortEntrance_1.FilterSortEntrance(this.GetItem(3), this.FNt), this.GetExtendToggle(10)?.SetToggleStateForce(0)
    }
    ryi() {
        this.Spt = new LoopScrollView_1.LoopScrollView(this.GetLoopScrollViewComponent(1), this.GetItem(2).GetOwner(), this.V2e)
    }
    OnBeforeShow() {
        this.d4e(), this.uqC(), this.Mmi()
    }
    d4e() {
        var e = ModelManager_1.ModelManager.PinballModel.GetAllWeaponDataList();
        LguiUtil_1.LguiUtil.TrySetLocalTextNew(this.GetText(11), "Pinball_Weapon_Salvage_amount01", e.length), this.adi?.UpdateData(57, e)
    }
    OnAddEventListener() {
        EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnPinballWeaponLockChanged, this.aqC)
    }
    OnRemoveEventListener() {
        EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnPinballWeaponLockChanged, this.aqC)
    }
    async Mmi() {
        LguiUtil_1.LguiUtil.TrySetLocalTextNew(this.GetText(8), "Pinball_Weapon_Salvage_amount02", this.gh1.size, MAX_SELECT_COUNT);
        let e = 0;
        for (const r of this.gh1) {
            var i, t = ModelManager_1.ModelManager.PinballModel.GetWeaponDataByIncId(r);
            t && ((i = ConfigManager_1.ConfigManager.PinballConfig?.GetPinballWeaponConfigById(t.Id)) ? e += i.FragmentNum : Log_1.Log.CheckError() && Log_1.Log.Error("PinballBattle", 87, "找不到武器配置", ["Id", t.Id]))
        }
        this.iqC[1] = e;
        var s = {
            Type: 2,
            Item: this.iqC
        };
        await this.tqC?.Apply(s)
    }
    uqC() {
        var e; - 1 === this.N9C ? (this.GetText(5)?.SetUIActive(!0), this.rqC?.Hide(), this.oqC?.Hide()) : (this.GetText(5)?.SetUIActive(!1), (e = ModelManager_1.ModelManager.PinballModel.GetWeaponDataByIncId(this.N9C)) ? (this.rqC?.Refresh(e), this.rqC?.Show(), this.oqC?.Refresh(e), this.oqC?.Show()) : Log_1.Log.CheckError() && Log_1.Log.Error("PinballBattle", 87, "找不到武器数据", ["IncId", this.N9C]))
    }
    async sqC() {
        await ActivityManager_1.ActivityManager.GetActivityController(Protocol_1.Aki.Protocol.uks.Proto_PinballActivity).RequestWeaponDecompose(this.gh1);
        var e = [{
            IncId: 0,
            ItemId: PinballDefine_1.PINBALL_CURRENCY_ITEM_ID
        }, this.iqC[1]];
        UiManager_1.UiManager.OpenView("PinballWeaponDecomposeResultView", e), this.U1c(), this.N9C = -1, this.d4e(), this.uqC(), this.Mmi()
    }
    lqC(e, i = !1) {
        var t = ModelManager_1.ModelManager.PinballModel.GetWeaponDataByIncId(e);
        return t ? t.GetIsLock() ? (i && ControllerHolder_1.ControllerHolder.ScrollingTipsController.ShowTipsById("WeaponLockTipsText"), !1) : 0 < t.RoleId ? (i && ControllerHolder_1.ControllerHolder.ScrollingTipsController.ShowTipsByTextId("Pinball_Weapon_ArmInfo03"), !1) : !(this.gh1.size >= MAX_SELECT_COUNT && (i && ControllerHolder_1.ControllerHolder.ScrollingTipsController.ShowTipsById("WeaponFullMaterialText"), 1)) : (Log_1.Log.CheckError() && Log_1.Log.Error("PinballBattle", 87, "找不到武器数据", ["IncId", e]), !1)
    }
    _qC(e) {
        var i = ModelManager_1.ModelManager.PinballModel.GetWeaponDataByIncId(e);
        i && (i.IsSelected = !0, this.gh1.add(e))
    }
    hqC(e) {
        var i = ModelManager_1.ModelManager.PinballModel.GetWeaponDataByIncId(e);
        i && (i.IsSelected = !1, this.gh1.delete(e))
    }
    U1c() {
        for (const i of this.gh1) {
            var e = ModelManager_1.ModelManager.PinballModel.GetWeaponDataByIncId(i);
            e && (e.IsSelected = !1)
        }
        this.gh1.clear()
    }
    OnBeforeDestroy() {
        this.U1c()
    }
}
exports.PinballWeaponDecomposeView = PinballWeaponDecomposeView;
//# sourceMappingURL=PinballWeaponDecomposeView.js.map