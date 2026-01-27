"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.ArtemisDialogueParentItem = void 0;
const UE = require("ue"),
    ConfigManager_1 = require("../../../../Manager/ConfigManager"),
    UiPanelBase_1 = require("../../../../Ui/Base/UiPanelBase"),
    LguiUtil_1 = require("../../../Util/LguiUtil"),
    ArtemisChatLeftItem_1 = require("./ArtemisChatLeftItem"),
    ArtemisChatRightItem_1 = require("./ArtemisChatRightItem");
class ArtemisDialogueParentItem extends UiPanelBase_1.UiPanelBase {
    constructor() {
        super(...arguments), this.Bzm = 0, this.kzm = 0, this.qzm = [], this.Ozm = [], this.G8f = [], this.WaitCallback = () => {}
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIItem],
            [1, UE.UIItem]
        ]
    }
    OnBeforeShow() {
        this.GetItem(0)?.SetUIActive(!1), this.GetItem(1)?.SetUIActive(!1)
    }
    RefreshChatUiItem(t, i, e) {
        this.RefreshChatUiItemAsync(t, i, e)
    }
    async RefreshChatUiItemAsync(t, i, e) {
        this.Bzm = 0, this.kzm = 0, this.G8f.length = 0, this.Gzm();
        var s, h, a, r = [];
        for (const n of t) 0 < n && (s = ConfigManager_1.ConfigManager.ArtemisActivityConfig.GetArtemisChatConfigById(n)) && (h = i ? s.LockChatContent : s.ChatContent, a = i ? s.LockChatTexture : s.ChatTexture, r.push(this.AddDialogueItem(s.IsLeft, {
            Content: h,
            PicturePath: a,
            IsLock: i,
            IsShowEffect: e
        })));
        await Promise.all(r), this.WaitCallback?.()
    }
    async AddDialogueItem(t, i) {
        t ? (this.Bzm++, await this.Fzm(i)) : (this.kzm++, await this.Nzm(i))
    }
    Gzm() {
        if (0 < this.qzm?.length)
            for (const t of this.qzm) t?.SetUiActive(!1);
        if (0 < this.Ozm?.length)
            for (const i of this.Ozm) i?.SetUiActive(!1)
    }
    GetFirstItem() {
        if (0 < this.G8f?.length) return this.G8f[0]
    }
    GetLastItem() {
        if (0 < this.G8f?.length) return this.G8f[this.G8f?.length - 1]
    }
    async Fzm(t) {
        var i, e;
        t && (this.Bzm >= this.qzm?.length ? (e = this.GetItem(0)) && (i = new ArtemisChatLeftItem_1.ArtemisChatLeftItem, e = LguiUtil_1.LguiUtil.CopyItem(e, this.RootItem), this.qzm.push(i), this.G8f.push(e), await i.CreateThenShowByActorAsync(e.GetOwner()), i.SetContent(t)) : ((e = this.qzm[this.Bzm])?.SetUiActive(!0), e?.SetContent(t), this.G8f?.push(e?.GetRootItem())))
    }
    async Nzm(t) {
        var i, e;
        this.kzm >= this.Ozm?.length ? (e = this.GetItem(1)) && (i = new ArtemisChatRightItem_1.ArtemisChatRightItem, e = LguiUtil_1.LguiUtil.CopyItem(e, this.RootItem), this.Ozm.push(i), this.G8f.push(e), await i.CreateThenShowByActorAsync(e.GetOwner()), i.SetContent(t)) : ((e = this.Ozm[this.kzm])?.SetUiActive(!0), e?.SetContent(t), this.G8f?.push(e?.GetRootItem()))
    }
    LeftPlayFixDoneLevelSequence() {
        if (0 < this.qzm?.length)
            for (const t of this.qzm) t?.GetActive() && t.PlayFixDoneLevelSequence()
    }
}
exports.ArtemisDialogueParentItem = ArtemisDialogueParentItem;
//# sourceMappingURL=ArtemisDialogueParentItem.js.map