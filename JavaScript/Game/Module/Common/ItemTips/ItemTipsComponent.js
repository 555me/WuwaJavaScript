"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.ItemTipsComponentContentComponent = exports.ItemTipsComponent = void 0;
const UE = require("ue"),
    CustomPromise_1 = require("../../../../Core/Common/CustomPromise"),
    Log_1 = require("../../../../Core/Common/Log"),
    GlobalData_1 = require("../../../GlobalData"),
    ConfigManager_1 = require("../../../Manager/ConfigManager"),
    UiPanelBase_1 = require("../../../Ui/Base/UiPanelBase"),
    ItemTipsAbyssDangoComponent_1 = require("../../Dango/DangoAbyss/View/ItemTipsAbyssDangoComponent"),
    SkipTaskManager_1 = require("../../SkipInterface/SkipTaskManager"),
    LguiUtil_1 = require("../../Util/LguiUtil"),
    LevelSequencePlayer_1 = require("../LevelSequencePlayer"),
    ItemTipsCharacterComponent_1 = require("./SubComponents/ItemTipsCharacterComponent"),
    ItemTipsMaterialComponent_1 = require("./SubComponents/ItemTipsMaterialComponent"),
    ItemTipsVisionComponent_1 = require("./SubComponents/ItemTipsVisionComponent"),
    ItemTipsWeaponComponent_1 = require("./SubComponents/ItemTipsWeaponComponent");
class ItemTipsComponent extends UiPanelBase_1.UiPanelBase {
    constructor() {
        super(...arguments), this.SPe = void 0, this.zz = void 0
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIItem]
        ]
    }
    async OnBeforeStartAsync() {
        this.zz = new ItemTipsComponentContentComponent, await this.zz.CreateByActorAsync(this.GetItem(0)
            .GetOwner())
    }
    OnStart() {
        this.SPe = new LevelSequencePlayer_1.LevelSequencePlayer(this.RootItem)
    }
    OnBeforeShow() {
        this.bco()
    }
    bco() {
        this.SPe?.PlaySequencePurely("Start")
    }
    async PlayCloseSequence() {
        var e = new CustomPromise_1.CustomPromise;
        await this.SPe.PlaySequenceAsync("Close", e)
    }
    RefreshTipsComponentByType(e) {
        this.zz?.RefreshTipsComponentByType(e)
    }
    Refresh(e) {
        this.zz?.Refresh(e)
    }
    SetTipsNumShow(e) {
        this.zz?.SetTipsNumShow(e)
    }
    SetTipsComponentLockButton(e) {
        this.zz?.SetTipsComponentLockButton(e)
    }
}
exports.ItemTipsComponent = ItemTipsComponent;
class ItemTipsComponentContentComponent extends UiPanelBase_1.UiPanelBase {
    constructor() {
        super(...arguments), this.ItemType = void 0, this.axt = void 0, this.hxt = new Map, this.fG0 = -1, this
            .qTt = 0, this.lxt = new Map([
                [0, ItemTipsMaterialComponent_1.TipsMaterialComponent],
                [1, ItemTipsWeaponComponent_1.TipsWeaponComponent],
                [2, ItemTipsVisionComponent_1.TipsVisionComponent],
                [3, ItemTipsCharacterComponent_1.ItemTipsCharacterComponent],
                [6, ItemTipsAbyssDangoComponent_1.ItemTipsAbyssDangoComponent],
                [9, ItemTipsMaterialComponent_1.TipsMaterialComponent]
            ]), this.CG0 = () => {
                SkipTaskManager_1.SkipTaskManager.Run(this.fG0, this.qTt)
            }
    }
    GetComponentByType(e) {
        if (!this.hxt.has(e)) {
            var t = this.lxt.get(e);
            if (!t) return void(Log_1.Log.CheckError() && Log_1.Log.Error("Item", 37,
                "[ItemTips] 常规Tips组件未注册,请检查类型", ["Type", e]));
            t = new t(this.GetItem(4));
            this.hxt.set(e, t)
        }
        return this.hxt.get(e)
    }
    RefreshTipsComponentByType(e) {
        this.GetComponentByType(e.ItemType)
            .Refresh(e), this.GetComponentByType(e.ItemType)
            .SetVisible(!0)
    }
    SetTipsComponentVisibleByType(e, t) {
        e = this.hxt.get(e);
        e && e.SetVisible(t)
    }
    SetTipsComponentLockButton(e) {
        void 0 !== this.ItemType && this.GetComponentByType(this.ItemType)
            .SetLockButtonShow(e)
    }
    SetTipsNumShow(e) {
        void 0 !== this.ItemType && this.GetComponentByType(this.ItemType)
            .SetPanelNumVisible(e)
    }
    GetTipsPreviewType() {
        return this.fG0
    }
    GetTipsItemConfigId() {
        return this.qTt
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIText],
            [1, UE.UITexture],
            [2, UE.UITexture],
            [3, UE.UINiagara],
            [4, UE.UIItem],
            [5, UE.UIText],
            [6, UE.UITexture],
            [7, UE.UIItem],
            [8, UE.UIButtonComponent]
        ], this.BtnBindInfo = [
            [8, this.CG0]
        ]
    }
    OnStart() {
        this.GetTexture(1)
            .SetUIActive(!1), this.GetButton(8)
            .RootUIComp.SetUIActive(!1)
    }
    OnBeforeDestroy() {
        this.hxt.forEach((e, t) => {
            e.Destroy()
        }), this.hxt.clear(), this.axt && (this.axt = void 0)
    }
    Refresh(e) {
        void 0 !== this.ItemType && this.SetTipsComponentVisibleByType(this.ItemType, !1), this.ItemType = e
            .ItemType, this.qTt = e.ConfigId, this.fG0 = e.PreviewType, this._xt(e), this
            .RefreshTipsComponentByType(e), this.SetActive(!0)
    }
    _xt(e) {
        this.ZC1(e), this.e01(e), this.t01(e), this.pG0(e), this.uxt(e.ConfigId)
    }
    ZC1(e) {
        var t, i = this.GetText(0);
        e.IsQualityByType ? i.SetUIActive(!1) : (t = ConfigManager_1.ConfigManager.ItemConfig.GetQualityConfig(e
                .QualityId), t = UE.Color.FromHex(t.DropColor), this.GetText(0)
            .SetColor(t), LguiUtil_1.LguiUtil.SetLocalTextNew(i, e.Title))
    }
    e01(e) {
        var t = this.GetItem(7);
        e.IsQualityByType ? t.SetUIActive(!1) : (e = ConfigManager_1.ConfigManager.InventoryConfig
            .GetItemQualityConfig(e.QualityId), e = UE.Color.FromHex(e.ItemTipsEffectColor), t.SetColor(e),
            t.SetUIActive(!0))
    }
    t01(e) {
        this.GetTexture(2)
            .SetUIActive(!1), this.GetTexture(6)
            .SetUIActive(!1);
        let t = this.GetTexture(2);
        e.IsShowIconBig() && (t = this.GetTexture(6)), e.IsIconByType ? t.SetUIActive(!1) : (t.SetUIActive(!0),
            this.SetItemIcon(t, e.ConfigId))
    }
    pG0(e) {
        this.GetButton(8)
            .RootUIComp.SetUIActive(-1 !== e.PreviewType && e.ShowPreview)
    }
    uxt(e) {
        var t = this.GetText(5);
        GlobalData_1.GlobalData.IsPlayInEditor ? (LguiUtil_1.LguiUtil.SetLocalText(t, "CommonTipsDebugItemId",
            e), t.SetUIActive(!0)) : t.SetUIActive(!1)
    }
    GetGuideUiItemAndUiItemForShowEx(e) {
        return 0 !== e.length && "DangoPlugin" === e[0] ? this.hxt?.get(6)
            ?.GetGuideUiItemAndUiItemForShowEx(e) : void 0
    }
}
exports.ItemTipsComponentContentComponent = ItemTipsComponentContentComponent;
//# sourceMappingURL=ItemTipsComponent.js.map
