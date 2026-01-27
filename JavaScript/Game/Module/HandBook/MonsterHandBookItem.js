"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.MonsterHandBookItem = void 0;
const UE = require("ue"),
    EventDefine_1 = require("../../Common/Event/EventDefine"),
    EventSystem_1 = require("../../Common/Event/EventSystem"),
    ConfigManager_1 = require("../../Manager/ConfigManager"),
    ModelManager_1 = require("../../Manager/ModelManager"),
    UiPanelBase_1 = require("../../Ui/Base/UiPanelBase"),
    LoopScrollMediumItemGrid_1 = require("../Common/MediumItemGrid/LoopScrollMediumItemGrid"),
    GenericLayout_1 = require("../Util/Layout/GenericLayout"),
    LguiUtil_1 = require("../Util/LguiUtil");
class MonsterHandBookItem extends UiPanelBase_1.UiPanelBase {
    constructor() {
        super(...arguments), this.OnClickCallBack = void 0, this.chd = void 0, this.dhd = void 0
    }
    async Init(t) {
        await super.CreateByActorAsync(t.GetOwner(), void 0, !0), await this.WZt()
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIItem],
            [1, UE.UIItem]
        ]
    }
    async WZt() {
        this.chd = new MonsterHandBookTitleItem, this.AddChild(this.chd), this.dhd = new MonsterHandBookLayoutItem, this.AddChild(this.dhd);
        var t = this.GetItem(0),
            e = (t.SetUIActive(!1), this.GetItem(1));
        e.SetUIActive(!1), await Promise.all([this.chd.CreateByActorAsync(t.GetOwner()), this.dhd.CreateByActorAsync(e.GetOwner())]), this.dhd.OnClickCallBack = this.OnClickCallBack
    }
    GetUsingItem(t) {
        return (t.TitleId ? this.GetItem(0) : this.GetItem(1)).GetOwner()
    }
    ClearItem() {
        this.Destroy()
    }
    Update(t, e) {
        this.chd?.SetUiActive(!1), this.dhd?.SetUiActive(!1), t.TitleId ? (this.chd?.SetUiActive(!0), this.chd?.Update(t.TitleId)) : t.MonsterList && (this.dhd?.SetUiActive(!0), this.dhd?.Update(t.MonsterList))
    }
}
exports.MonsterHandBookItem = MonsterHandBookItem;
class MonsterHandBookTitleItem extends UiPanelBase_1.UiPanelBase {
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIText]
        ]
    }
    Update(t) {
        LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(0), t)
    }
}
class MonsterHandBookLayoutItem extends UiPanelBase_1.UiPanelBase {
    constructor() {
        super(...arguments), this.OnClickCallBack = void 0, this.Tei = void 0, this.sGe = () => {
            var t = new MonsterHandBookMonsterItem;
            return t.OnClickCallBack = this.OnClickCallBack, t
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
    Update(t) {
        this.Tei?.RefreshByData(t, () => {
            for (const t of this.Tei?.GetLayoutItemList() ?? [])
                if (t.HandBookId === ModelManager_1.ModelManager.HandBookModel.CurrentSelectMonsterHandBookId) {
                    t.OnSelected(!0);
                    break
                }
        })
    }
}
class MonsterHandBookMonsterItem extends LoopScrollMediumItemGrid_1.LoopScrollMediumItemGrid {
    constructor() {
        super(...arguments), this.HandBookId = 0, this.Rjt = !0, this.OnClickCallBack = void 0, this.OnHandBookRead = (t, e) => {
            0 === t && e === this.HandBookId && this.SetNewVisible(!1)
        }
    }
    OnStart() {
        EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnHandBookRead, this.OnHandBookRead)
    }
    OnBeforeDestroy() {
        EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnHandBookRead, this.OnHandBookRead)
    }
    OnRefresh(t, e, i) {
        this.HandBookId = t, this.SetSelected(e);
        t = ConfigManager_1.ConfigManager.MonsterInfoConfig.GetMonsterInfoConfig(this.HandBookId);
        if (t) {
            e = ConfigManager_1.ConfigManager.HandBookConfig.GetMonsterHandBookConfigById(this.HandBookId);
            if (e?.DefaultUnlock) {
                this.Rjt = !1;
                const o = {
                    Type: 3,
                    Data: this.HandBookId,
                    MonsterId: t.Id,
                    BottomTextId: t.Name
                };
                void this.Apply(o)
            } else {
                var s = ModelManager_1.ModelManager.HandBookModel.GetHandBookInfo(0, this.HandBookId),
                    n = 0 < e.OriginalFormInfoId ? e.OriginalFormInfoId : this.HandBookId,
                    n = ModelManager_1.ModelManager.AdventureGuideModel.GetMonsterDetectData(n),
                    e = !(0 < e.OriginalFormInfoId || s?.IsRead);
                this.Rjt = n?.IsLock ?? !0;
                const o = {
                    Type: 3,
                    Data: this.HandBookId,
                    MonsterId: this.Rjt ? void 0 : t.Id,
                    IsNewVisible: !this.Rjt && e,
                    IsPhantomLock: this.Rjt,
                    BottomTextId: this.Rjt ? "Text_UnDiscovered_Text" : t.Name
                };
                this.Apply(o)
            }
        }
    }
    OnSelected(t) {
        this.SetSelected(!0, !0), t && this.OnExtendToggleStateChanged(1)
    }
    OnDeselected(t) {
        this.SetSelected(!1, !0)
    }
    OnExtendToggleStateChanged(t) {
        1 === t && this.OnClickCallBack?.(this.GetItemGridExtendToggle(), this.HandBookId, this.Rjt)
    }
}
//# sourceMappingURL=MonsterHandBookItem.js.map