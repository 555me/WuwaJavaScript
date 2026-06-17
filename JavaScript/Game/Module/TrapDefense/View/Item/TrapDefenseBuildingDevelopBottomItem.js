"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.TrapDefenseBuildingDevelopBottomGrid = exports.TrapDefenseBuildingDevelopBottomItem = void 0;
const UE = require("ue"),
    EventDefine_1 = require("../../../../Common/Event/EventDefine"),
    EventSystem_1 = require("../../../../Common/Event/EventSystem"),
    ModelManager_1 = require("../../../../Manager/ModelManager"),
    UiPanelBase_1 = require("../../../../Ui/Base/UiPanelBase"),
    CommonDragLogic_1 = require("../../../../Ui/Common/CommonDragLogic"),
    GridProxyAbstract_1 = require("../../../Util/Grid/GridProxyAbstract"),
    GenericLayout_1 = require("../../../Util/Layout/GenericLayout"),
    LguiUtil_1 = require("../../../Util/LguiUtil"),
    TrapDefenseBuildingDevelopBottomInfoItem_1 = require("./TrapDefenseBuildingDevelopBottomInfoItem"),
    TrapDefenseBuildingDevelopDragDataItem_1 = require("./TrapDefenseBuildingDevelopDragDataItem");
class TrapDefenseBuildingDevelopBottomItem extends UiPanelBase_1.UiPanelBase {
    constructor(e) {
        super(), this.IsInDungeon = e, this.Layout = void 0, this.DataList = [], this.MenuData = void 0, this
            .CurSelectedIndex = 0, this.HasInit = !1, this.ezc = () => {
                ModelManager_1.ModelManager.TrapDefenseModel.ViewModelBuildingDevelop.EquipOrgan(this
                    .CurSelectedIndex, this.MenuData)
            }, this.B0d = () => {
                ModelManager_1.ModelManager.TrapDefenseModel.ViewModelBuildingDevelop.QuickEquipOrgan()
            }, this.Kwi = e => {
                var t = e.GetSlotData();
                t && EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName
                        .TrapDefenseBuildingBottomSelectUpdate, t), this.CurSelectedIndex = e.GetIndex(), t ===
                    this.MenuData ? LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(4),
                        "TowerDefense_Battle_Unload") : LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(4),
                        this.uKd(t)), this.Layout.DeselectCurrentGridProxy(), this.Layout?.SelectGridProxy(this
                        .CurSelectedIndex)
            }, this.Lke = e => this.HasInit ? this.CurSelectedIndex !== e.GetIndex() : this.HasInit = !0, this
            .Bqe = () => {
                var e = new TrapDefenseBuildingDevelopBottomGrid;
                return e.OnClickCb = this.Kwi, e.CanExecuteChangeCb = this.Lke, e
            }, this.xtd = () => new TrapDefenseBuildingDevelopDragDataItem_1
            .TrapDefenseBuildingDevelopDragDataItem
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIItem],
            [1, UE.UIHorizontalLayout],
            [2, UE.UIItem],
            [3, UE.UIButtonComponent],
            [4, UE.UIText],
            [5, UE.UIButtonComponent]
        ], this.BtnBindInfo = [
            [3, this.B0d],
            [5, this.ezc]
        ]
    }
    async OnBeforeStartAsync() {
        var e;
        this.GetItem(0)
            ?.SetUIActive(this.IsInDungeon), this.IsInDungeon && (this.Layout = new GenericLayout_1
                .GenericLayout(this.GetHorizontalLayout(1), this.Bqe), this.DataList = ModelManager_1
                .ModelManager.TrapDefenseModel.ViewModelBuildingDevelop.GetSlotData(), await this.Layout
                .RefreshByDataAsync(this.DataList, !0), this.Layout.SelectGridProxy(0, !0), e = 0 < (e =
                    ModelManager_1.ModelManager.TrapDefenseModel.GetCurInstToLevelData())
                .Config.RecommendBuildingType.length || 0 < e.Config.RecommendAuxiliaryType.length, this
                .GetButton(3)
                ?.RootUIComp.SetUIActive(e))
    }
    CheckCurSlotEmpty() {
        return this.DataList[this.CurSelectedIndex].GetSlotData()
    }
    SetMenuSelectedData(e) {
        (this.MenuData = e) === this.DataList[this.CurSelectedIndex].GetSlotData() ? LguiUtil_1.LguiUtil
            .SetLocalTextNew(this.GetText(4), "TowerDefense_Battle_Unload") : LguiUtil_1.LguiUtil
            .SetLocalTextNew(this.GetText(4), this.uKd(e))
    }
    UpdateSlot() {
        for (const e of this.Layout.GetLayoutItemList()) e.UpdateData()
    }
    UpdateEquipTxt() {
        this.DataList[this.CurSelectedIndex].GetSlotData() === this.MenuData ? LguiUtil_1.LguiUtil
            .SetLocalTextNew(this.GetText(4), "TowerDefense_Battle_Unload") : LguiUtil_1.LguiUtil
            .SetLocalTextNew(this.GetText(4), this.uKd(this.MenuData))
    }
    uKd(e) {
        return !e || e.IsBuilding ? "TowerDefense_Battle_Equip" : "TowerDefense_Battle_Equip_Auxiliary"
    }
    InitBottomDragLogic() {
        var e = [];
        for (const s of this.Layout.GetLayoutItemList()) {
            var t = s.GetDataItem(),
                i = new CommonDragLogic_1.CommonDragItemLogic(t.GetRootItem(), t.GetDragComp(), s.GridIndex,
                    this.xtd);
            t.SetDragLogic(i), e.push(i)
        }
        return e
    }
    InitBottomDragItem() {
        var e = [];
        for (const t of this.Layout.GetLayoutItemList()) e.push(t.GetDataItem());
        return e
    }
}
exports.TrapDefenseBuildingDevelopBottomItem = TrapDefenseBuildingDevelopBottomItem;
class TrapDefenseBuildingDevelopBottomGrid extends GridProxyAbstract_1.GridProxyAbstract {
    constructor() {
        super(...arguments), this.OnClickCb = void 0, this.CanExecuteChangeCb = void 0, this.Data = void 0, this
            .DataItem = void 0
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIItem]
        ]
    }
    async OnBeforeStartAsync() {
        this.DataItem = new TrapDefenseBuildingDevelopBottomInfoItem_1.TrapDefenseBuildingDevelopBottomInfoItem,
            this.DataItem.OnClickCb = this.OnClickCb, this.DataItem.CanExecuteChangeCb = this
            .CanExecuteChangeCb, await this.DataItem.CreateThenShowByActorAsync(this.GetItem(0)
                .GetOwner())
    }
    OnBeforeDestroy() {
        this.DataItem = void 0
    }
    Refresh(e, t, i) {
        this.Data = e, this.UpdateData()
    }
    UpdateData() {
        this.DataItem.Refresh(this.Data)
    }
    OnSelected(e) {
        this.DataItem?.SetSelected(!0), e && this.OnClickCb?.(this.Data)
    }
    OnDeselected(e) {
        this.DataItem?.SetSelected(!1)
    }
    GetDataItem() {
        return this.DataItem
    }
}
exports.TrapDefenseBuildingDevelopBottomGrid = TrapDefenseBuildingDevelopBottomGrid;
//# sourceMappingURL=TrapDefenseBuildingDevelopBottomItem.js.map
