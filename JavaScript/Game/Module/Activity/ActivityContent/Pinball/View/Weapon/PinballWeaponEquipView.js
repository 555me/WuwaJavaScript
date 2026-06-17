"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.PinballWeaponEquipView = void 0;
const UE = require("ue"),
    MultiTextLang_1 = require("../../../../../../../Core/Define/ConfigQuery/MultiTextLang"),
    EventDefine_1 = require("../../../../../../Common/Event/EventDefine"),
    EventSystem_1 = require("../../../../../../Common/Event/EventSystem"),
    ConfigManager_1 = require("../../../../../../Manager/ConfigManager"),
    ModelManager_1 = require("../../../../../../Manager/ModelManager"),
    UiAsyncTask_1 = require("../../../../../../Ui/Base/UiAsyncTask"),
    UiViewBase_1 = require("../../../../../../Ui/Base/UiViewBase"),
    PopupCaptionItem_1 = require("../../../../../../Ui/Common/PopupCaptionItem"),
    UiManager_1 = require("../../../../../../Ui/UiManager"),
    FilterSortEntrance_1 = require("../../../../../Common/FilterSort/FilterSortEntrance"),
    ConfirmBoxDefine_1 = require("../../../../../ConfirmBox/ConfirmBoxDefine"),
    LguiUtil_1 = require("../../../../../Util/LguiUtil"),
    MultiTemplateScrollView_1 = require("../../../../../Util/ScrollView/MultiTemplateScrollView"),
    ActivityControllerHolder_1 = require("../../../../ActivityControllerHolder"),
    PinballDefine_1 = require("../../PinballDefine"),
    PinballItemSyncWeaponGridView_1 = require("../Item/PinballItemSyncWeaponGridView"),
    PinballWeaponEquipTipItem_1 = require("./PinballWeaponEquipTipItem"),
    PinballWeaponEquipTitleItem_1 = require("./PinballWeaponEquipTitleItem");
class PinballWeaponEquipView extends UiViewBase_1.UiViewBase {
    constructor() {
        super(...arguments), this.hLt = -1, this.F9C = void 0, this.Pe = void 0, this.SWC = !1, this.f7 = 0,
            this.GridDataList = [], this.CanEquipWeaponGridDataList = [], this
            .CanNotEquipWeaponGridDataList = [], this.AllWeaponGridDataList = [], this
            .CurSelectedWeaponTipData = void 0, this.CurEquipWeaponTipData = void 0, this
            .CurEquipWeaponTipItem = void 0, this.CurSelectedWeaponTipItem = void 0, this
            .WeaponMultiTemplateScrollView = void 0, this.CaptionItem = void 0, this.FilterSortEntrance =
            void 0, this.A3C = (i, t) => {
                this.IXC(i)
            }, this.MXC = (i, t, e) => {
                this.UpdateGridData(i), this.F9C ? this.hLt = this.GridDataList.findIndex(i => i === this.F9C) :
                    this.hLt = -1, t || this.RefreshGrids()
            }, this.H9C = i => {
                1 === i.State && (i = i.View, this.SelectGrid(i.GridIndex))
            }, this.u7i = () => {
                var i = this.CurSelectedWeaponTipData?.WeaponData;
                i && (0 < (i = i.RoleId) && i !== this.Pe?.RoleData.GetId() ? this.OpenReplaceConfirmView() :
                    this.EquipCurSelectedWeapon())
            }, this.j9C = i => {
                this.SWC = 1 === i, this.RefreshCurEquipWeaponTipShowState()
            }, this.xzC = () => {
                UiManager_1.UiManager.OpenView("PinballWeaponDecomposeView")
            }, this.I5t = () => {
                this.CloseMe()
            }
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIItem],
            [1, UE.UIExtendToggle],
            [2, UE.UIMultiTemplateScrollViewComponent],
            [3, UE.UIText],
            [4, UE.UIItem],
            [5, UE.UIButtonComponent],
            [6, UE.UIItem],
            [7, UE.UIItem],
            [8, UE.UIItem],
            [9, UE.UIItem],
            [10, UE.UIItem]
        ], this.BtnBindInfo = [
            [1, this.j9C],
            [5, this.xzC]
        ]
    }
    async OnBeforeStartAsync() {
        this.Pe = this.OpenParam, this.CurEquipWeaponTipItem = new PinballWeaponEquipTipItem_1
            .PinballWeaponEquipTipItem, this.CurSelectedWeaponTipItem = new PinballWeaponEquipTipItem_1
            .PinballWeaponEquipTipItem, this.CaptionItem = new PopupCaptionItem_1.PopupCaptionItem, this
            .FilterSortEntrance = new FilterSortEntrance_1.FilterSortEntrance(this.GetItem(4), this.MXC), this
            .f7 = ModelManager_1.ModelManager.PinballModel.GetPinballWeaponPackageCapacity(), await Promise.all(
                [this.CurEquipWeaponTipItem.CreateThenShowByActorAsync(this.GetItem(8)
                    .GetOwner()), this.CurSelectedWeaponTipItem.CreateThenShowByActorAsync(this.GetItem(10)
                    .GetOwner()), this.CaptionItem.CreateThenShowByActorAsync(this.GetItem(0)
                    .GetOwner())]), this.CurEquipWeaponTipItem.SetLockToggleShowState(!1), this.CaptionItem
            .SetCloseCallBack(this.I5t), this.WeaponMultiTemplateScrollView = new MultiTemplateScrollView_1
            .MultiTemplateScrollView(this.GetMultiTemplateScrollViewComponent(2))
    }
    OnAddEventListener() {
        EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnPinballWeaponLockChanged, this.A3C)
    }
    OnRemoveEventListener() {
        EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnPinballWeaponLockChanged, this.A3C)
    }
    OnBeforeShow() {
        let i = 0,
            t = (this.F9C && (i = this.F9C.Data.WeaponData.IncId, this.F9C = void 0), this.ARp(), this
                .FilterSortEntrance.UpdateData(59, this.AllWeaponGridDataList), -1);
        (t = 0 < i ? this.X9C(i) : t) < 0 && (t = 1), this.SetSelectedGridData(t), this
            .UpdateCurSelectedWeaponTipData(), this.UpdateCurEquipWeaponTipData(), this.RefreshGrids(), this
            .RefreshCurSelectedWeaponTip(), this.RefreshCurEquipWeaponTip(), this
            .RefreshCurEquipWeaponTipShowState(), this.RefreshWeaponCountText()
    }
    OnAfterShow() {
        this.BzC()
    }
    ARp() {
        if (this.Pe) {
            this.AllWeaponGridDataList.length = 0;
            var i = this.Pe.ActivityData.GetWeaponDataAll(),
                t = this.Pe.RoleData.GetConfig(),
                e = t.Id,
                s = t.PersonWeaponType,
                n = t.WeaponType,
                h = ModelManager_1.ModelManager.PinballModel;
            for (const o of i) {
                var a = h.CheckWeaponCanEquip(o, n, s),
                    r = o.RoleId === e,
                    a = this.$9C(o, a, r),
                    r = new PinballItemSyncWeaponGridView_1.PinballWeaponMultiTemplateGridData(a);
                this.AllWeaponGridDataList.push(r)
            }
        }
    }
    UpdateGridData(i) {
        if (this.Pe) {
            this.GridDataList.length = 0, this.CanEquipWeaponGridDataList.length = 0, this
                .CanNotEquipWeaponGridDataList.length = 0;
            for (const t of i)(t.Data.CanEquip ? this.CanEquipWeaponGridDataList : this
                    .CanNotEquipWeaponGridDataList)
                .push(t);
            var i = this.Pe.RoleData.GetConfig()
                .WeaponType,
                i = ConfigManager_1.ConfigManager.PinballConfig.GetPinballWeaponTypeConfigById(i),
                i = {
                    TypeIconPath: i.Icon,
                    DescTextData: new LguiUtil_1.TableTextArgNew("Pinball_Weapon_SelectInfo01", [MultiTextLang_1
                        .configMultiTextLang.GetLocalTextNew(i.Name)
                    ]),
                    CanEquip: !0
                },
                i = new PinballWeaponEquipTitleItem_1.PinballWeaponEquipTitleGridData(i);
            this.GridDataList.push(i), this.GridDataList.push(...this.CanEquipWeaponGridDataList), 0 !== this
                .CanNotEquipWeaponGridDataList.length && (i = {
                        TypeIconPath: PinballDefine_1.WEAPON_CANNOT_EQUIP_ICON_PATH,
                        DescTextData: new LguiUtil_1.TableTextArgNew("Pinball_Weapon_SelectInfo02"),
                        CanEquip: !1
                    }, i = new PinballWeaponEquipTitleItem_1.PinballWeaponEquipTitleGridData(i), this
                    .GridDataList.push(i), this.GridDataList.push(...this.CanNotEquipWeaponGridDataList))
        }
    }
    UpdateWeaponGridDataIsCurRoleEquip(i) {
        i = i.Data;
        i.IsCurRoleEquip = i.WeaponData.RoleId === this.Pe?.RoleData.GetId()
    }
    SetSelectedGridData(i) {
        var t;
        i < 0 || i >= this.GridDataList.length || ((t = this.F9C) && (t.Data.IsSelected = !1), this.hLt = i,
            this.F9C = this.GridDataList[i], this.F9C.Data.IsSelected = !0, this
            .UpdateCurSelectedWeaponTipData())
    }
    UpdateCurSelectedWeaponTipData() {
        if (this.F9C) {
            let i = 2;
            this.F9C.Data.CanEquip && (t = this.F9C.Data.WeaponData.IncId === this.K9C(), i = t ? 1 : 0);
            var t = {
                WeaponData: this.F9C.Data.WeaponData,
                ShowButton: !0,
                State: i,
                ConfirmDelegate: this.u7i
            };
            this.CurSelectedWeaponTipData = t
        }
    }
    UpdateCurEquipWeaponTipData() {
        var i = this.Pe?.RoleData;
        i && (i = i.GetWeaponData()) && (this.CurEquipWeaponTipData = {
            WeaponData: i,
            ShowButton: !1,
            State: 1
        })
    }
    RefreshGrids() {
        var i = new MultiTemplateScrollView_1.MultiTemplateScrollViewRefreshContext(this.GridDataList);
        i.PlayGridAnim = !0, this.WeaponMultiTemplateScrollView?.RefreshByData(i)
    }
    RefreshCurSelectedWeaponTip() {
        this.CurSelectedWeaponTipData && this.CurSelectedWeaponTipItem?.Refresh(this.CurSelectedWeaponTipData)
    }
    RefreshCurEquipWeaponTip() {
        this.CurEquipWeaponTipData && this.CurEquipWeaponTipItem?.Refresh(this.CurEquipWeaponTipData)
    }
    RefreshCurEquipWeaponTipShowState() {
        this.CurEquipWeaponTipData && this.GetItem(7)
            ?.SetUIActive(this.SWC)
    }
    RefreshWeaponCountText() {
        var i = this.AllWeaponGridDataList.length,
            t = this.GetText(3);
        LguiUtil_1.LguiUtil.SetLocalTextNew(t, "Pinball_Weapon_SelectInfo03", i, this.f7)
    }
    SelectGrid(i) {
        var t = this.hLt;
        t !== i && (this.SetSelectedGridData(i), -1 !== t && (t = this.WeaponMultiTemplateScrollView
                ?.GetProxyByGridIndex(t)) && t.RefreshToggleState(!1), (t = this
                .WeaponMultiTemplateScrollView?.GetProxyByGridIndex(i)) && t.RefreshToggleState(!1), this
            .RefreshCurSelectedWeaponTip(), this.UiViewSequence?.PlayOrReplaySequenceByName("Switch"))
    }
    EquipCurSelectedWeapon() {
        var i = new UiAsyncTask_1.UiAsyncTask("EquipCurSelectedWeapon", async () => {
            await this.EquipCurSelectedWeaponAsync()
        });
        this.RunAsyncTask(i)
    }
    OpenReplaceConfirmView() {
        var i, t, e = this.CurSelectedWeaponTipData?.WeaponData;
        !e || e.RoleId <= 0 || ((i = new ConfirmBoxDefine_1.ConfirmBoxDataNew(483))
            .IsEscViewTriggerCallBack = !1, i.FunctionMap.set(2, () => {
                this.EquipCurSelectedWeapon()
            }), t = e.Name, t = MultiTextLang_1.configMultiTextLang.GetLocalTextNew(t), e = ModelManager_1
            .ModelManager.PinballModel.GetRoleNameByPinballRoleId(e.RoleId), e = MultiTextLang_1
            .configMultiTextLang.GetLocalTextNew(e), i.TextArgs = [t, e], ActivityControllerHolder_1
            .ActivityControllerHolder.PinballController.OpenPinballSmallConfirmBoxView(i))
    }
    async EquipCurSelectedWeaponAsync() {
        var i, t, e, s, n;
        this.CurSelectedWeaponTipData && (e = this.Pe?.ActivityData) && (s = this.Pe?.RoleData) && (s = s
            .GetId(), t = this.CurSelectedWeaponTipData.WeaponData.IncId, i = this.K9C(),
            await ActivityControllerHolder_1.ActivityControllerHolder.PinballController
            .PinballWeaponWearRequestAsync(e.Id, s, t), t = e.GetRoleWeaponMaxQuality(s), this.Pe
            ?.ActivityData.UpdateRoleWeaponRedDot(), e = e.GetRoleWeaponMaxQuality(s), s = this.K9C(), (n =
                this.F$p(i)) && this.UpdateWeaponGridDataIsCurRoleEquip(n), (n = this.F$p(s)) && this
            .UpdateWeaponGridDataIsCurRoleEquip(n), this.UpdateCurEquipWeaponTipData(), this
            .UpdateCurSelectedWeaponTipData(), this.RefreshCurEquipWeaponTip(), this
            .RefreshCurSelectedWeaponTip(), this.IXC(i), this.IXC(s), t !== e) && (this.Es0(t), this.Es0(e))
    }
    Es0(t) {
        if (!(t <= 0))
            for (let i = 0; i < this.GridDataList.length; i++) 1 === this.GridDataList[i].GetTemplateIndex() &&
                this.GridDataList[i].Data.WeaponData.Quality === t && this.TXC(i)
    }
    IXC(i) {
        i <= 0 || (i = this.X9C(i)) < 0 || this.TXC(i)
    }
    TXC(i) {
        i < 0 || this.WeaponMultiTemplateScrollView?.RefreshProxyDirectly(i)
    }
    K9C() {
        var i = this.Pe?.RoleData;
        return (i = i && i.GetWeaponData()) ? i.IncId : 0
    }
    F$p(i) {
        for (const e of this.GridDataList)
            if (1 === e.GetTemplateIndex()) {
                var t = e;
                if (t.Data.WeaponData.IncId === i) return t
            }
    }
    X9C(t) {
        for (let i = 0; i < this.GridDataList.length; i++)
            if (1 === this.GridDataList[i].GetTemplateIndex())
                if (this.GridDataList[i].Data.WeaponData.IncId === t) return i;
        return -1
    }
    $9C(i, t, e) {
        return {
            WeaponData: i,
            IsSelected: !1,
            CanEquip: t,
            IsCurRoleEquip: e,
            QualityId: ConfigManager_1.ConfigManager.PinballConfig.GetPinballWeaponConfigById(i.Id)
                .QualityId,
            OnStateChangeDelegate: this.H9C,
            RoleId: this.Pe.RoleData.GetId()
        }
    }
    BzC() {
        var i;
        this.AllWeaponGridDataList.length >= this.f7 && ((i = new ConfirmBoxDefine_1.ConfirmBoxDataNew(484))
            .IsEscViewTriggerCallBack = !1, i.FunctionMap.set(2, () => {
                UiManager_1.UiManager.OpenView("PinballWeaponDecomposeView")
            }), ActivityControllerHolder_1.ActivityControllerHolder.PinballController
            .OpenPinballSmallConfirmBoxView(i))
    }
    GetGuideUiItemAndUiItemForShowEx(i) {
        return !(i.length <= 0) && "WeaponGrid" === i[0] && !(i.length < 2) && (i = Number.parseInt(i[1], 10), !
            (Number.isNaN(i) || i < 0 || i >= this.GridDataList.length)) && (i = (this
                .WeaponMultiTemplateScrollView?.GetProxyByGridIndex(i))
            ?.GetWeaponItemToggleRootUiItem?.()) ? [i, i] : void 0
    }
}
exports.PinballWeaponEquipView = PinballWeaponEquipView;
//# sourceMappingURL=PinballWeaponEquipView.js.map
