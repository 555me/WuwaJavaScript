"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.WeaponHandBookItem = void 0;
const UE = require("ue"),
    EventDefine_1 = require("../../Common/Event/EventDefine"),
    EventSystem_1 = require("../../Common/Event/EventSystem"),
    ConfigManager_1 = require("../../Manager/ConfigManager"),
    ModelManager_1 = require("../../Manager/ModelManager"),
    UiPanelBase_1 = require("../../Ui/Base/UiPanelBase"),
    LoopScrollMediumItemGrid_1 = require("../Common/MediumItemGrid/LoopScrollMediumItemGrid"),
    GenericLayout_1 = require("../Util/Layout/GenericLayout");
class WeaponHandBookItem extends UiPanelBase_1.UiPanelBase {
    constructor() {
        super(...arguments), this.OnClickCallBack = void 0, this.Mhd = void 0, this.Ehd = void 0
    }
    async Init(e) {
        await super.CreateByActorAsync(e.GetOwner(), void 0, !0), await this.WZt()
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIItem],
            [1, UE.UIItem]
        ]
    }
    async WZt() {
        this.Mhd = new WeaponHandBookTitleItem, this.AddChild(this.Mhd), this.Ehd =
            new WeaponHandBookLayoutItem, this.AddChild(this.Ehd);
        var e = this.GetItem(0),
            t = (e.SetUIActive(!1), this.GetItem(1));
        t.SetUIActive(!1), await Promise.all([this.Mhd.CreateByActorAsync(e.GetOwner()), this.Ehd
            .CreateByActorAsync(t.GetOwner())
        ]), this.Ehd.OnClickCallBack = this.OnClickCallBack
    }
    GetUsingItem(e) {
        return (e.TitleId ? this.GetItem(0) : this.GetItem(1))
            .GetOwner()
    }
    ClearItem() {
        this.Destroy()
    }
    Update(e, t) {
        this.Mhd?.SetUiActive(!1), this.Ehd?.SetUiActive(!1), e.TitleId ? (this.Mhd?.SetUiActive(!0), this.Mhd
            ?.Update(e.TitleId)) : e.ItemData && (this.Ehd?.SetUiActive(!0), this.Ehd?.Update(e.ItemData))
    }
}
exports.WeaponHandBookItem = WeaponHandBookItem;
class WeaponHandBookTitleItem extends UiPanelBase_1.UiPanelBase {
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIText]
        ]
    }
    Update(e) {
        this.GetText(0)
            ?.SetText(e)
    }
}
class WeaponHandBookLayoutItem extends UiPanelBase_1.UiPanelBase {
    constructor() {
        super(...arguments), this.OnClickCallBack = void 0, this.Tei = void 0, this.sGe = () => {
            var e = new WeaponHandBookWeaponItem;
            return e.OnClickCallBack = this.OnClickCallBack, e
        }
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIGridLayout]
        ]
    }
    OnStart() {
        this.Tei = new GenericLayout_1.GenericLayout(this.GetGridLayout(0), this.sGe)
    }
    Update(e) {
        this.Tei?.RefreshByData(e, () => {
            for (const e of this.Tei?.GetLayoutItemList() ?? [])
                if (e.HandBookId === ModelManager_1.ModelManager.HandBookModel
                    .CurrentSelectWeaponHandBookId) {
                    e.OnSelected(!0);
                    break
                }
        })
    }
}
class WeaponHandBookWeaponItem extends LoopScrollMediumItemGrid_1.LoopScrollMediumItemGrid {
    constructor() {
        super(...arguments), this.HandBookId = 0, this.OnClickCallBack = void 0, this.OnHandBookRead = (e,
        t) => {
            3 === e && t === this.HandBookId && this.SetNewVisible(!1)
        }
    }
    OnRefresh(e, t, i) {
        this.HandBookId = e.ItemId ?? 0, this.SetSelected(t);
        t = !ModelManager_1.ModelManager.HandBookModel.GetHandBookInfo(3, this.HandBookId)
            ?.IsRead, t = {
                Type: 4,
                Data: this.HandBookId,
                ItemConfigId: this.HandBookId,
                IsNewVisible: t,
                BottomTextId: e.IsSkin ? ConfigManager_1.ConfigManager.WeaponConfig.GetWeaponSkinConfig(this
                        .HandBookId)
                    .Name : ConfigManager_1.ConfigManager.WeaponConfig.GetWeaponConfigByItemId(this.HandBookId)
                    .WeaponName
            };
        this.Apply(t)
    }
    OnStart() {
        EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnHandBookRead, this.OnHandBookRead)
    }
    OnBeforeDestroy() {
        EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnHandBookRead, this.OnHandBookRead)
    }
    OnSelected(e) {
        this.SetSelected(!0, !0), e && this.OnExtendToggleStateChanged(1)
    }
    OnDeselected(e) {
        this.SetSelected(!1, !0)
    }
    OnExtendToggleStateChanged(e) {
        1 === e && this.OnClickCallBack?.(this.GetItemGridExtendToggle(), this.HandBookId)
    }
}
//# sourceMappingURL=WeaponHandBookItem.js.map
