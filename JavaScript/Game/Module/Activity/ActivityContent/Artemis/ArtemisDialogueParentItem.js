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
        super(...arguments), this.yef = 0, this.Sef = 0, this.Mef = [], this.Eef = [], this.ZYf = [], this
            .WaitCallback = () => {}
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIItem],
            [1, UE.UIItem]
        ]
    }
    OnBeforeShow() {
        this.GetItem(0)
            ?.SetUIActive(!1), this.GetItem(1)
            ?.SetUIActive(!1)
    }
    RefreshChatUiItem(t, i, e) {
        this.RefreshChatUiItemAsync(t, i, e)
    }
    async RefreshChatUiItemAsync(t, i, e) {
        this.yef = 0, this.Sef = 0, this.ZYf.length = 0, this.Ief();
        var s, h, a, r = [];
        for (const n of t) 0 < n && (s = ConfigManager_1.ConfigManager.ArtemisActivityConfig
            .GetArtemisChatConfigById(n)) && (h = i ? s.LockChatContent : s.ChatContent, a = i ? s
            .LockChatTexture : s.ChatTexture, r.push(this.AddDialogueItem(s.IsLeft, {
                Content: h,
                PicturePath: a,
                IsLock: i,
                IsShowEffect: e
            })));
        await Promise.all(r), this.WaitCallback?.()
    }
    async AddDialogueItem(t, i) {
        t ? (this.yef++, await this.Tef(i)) : (this.Sef++, await this.bef(i))
    }
    Ief() {
        if (0 < this.Mef?.length)
            for (const t of this.Mef) t?.SetUiActive(!1);
        if (0 < this.Eef?.length)
            for (const i of this.Eef) i?.SetUiActive(!1)
    }
    GetFirstItem() {
        if (0 < this.ZYf?.length) return this.ZYf[0]
    }
    GetLastItem() {
        if (0 < this.ZYf?.length) return this.ZYf[this.ZYf?.length - 1]
    }
    async Tef(t) {
        var i, e;
        t && (this.yef >= this.Mef?.length ? (e = this.GetItem(0)) && (i = new ArtemisChatLeftItem_1
            .ArtemisChatLeftItem, e = LguiUtil_1.LguiUtil.CopyItem(e, this.RootItem), this.Mef.push(i),
            this.ZYf.push(e), await i.CreateThenShowByActorAsync(e.GetOwner()), i.SetContent(t)) : ((e =
                this.Mef[this.yef])
            ?.SetUiActive(!0), e?.SetContent(t), this.ZYf?.push(e?.GetRootItem())))
    }
    async bef(t) {
        var i, e;
        this.Sef >= this.Eef?.length ? (e = this.GetItem(1)) && (i = new ArtemisChatRightItem_1
            .ArtemisChatRightItem, e = LguiUtil_1.LguiUtil.CopyItem(e, this.RootItem), this.Eef.push(i),
            this.ZYf.push(e), await i.CreateThenShowByActorAsync(e.GetOwner()), i.SetContent(t)) : ((e =
                this.Eef[this.Sef])
            ?.SetUiActive(!0), e?.SetContent(t), this.ZYf?.push(e?.GetRootItem()))
    }
    LeftPlayFixDoneLevelSequence() {
        if (0 < this.Mef?.length)
            for (const t of this.Mef) t?.GetActive() && t.PlayFixDoneLevelSequence()
    }
}
exports.ArtemisDialogueParentItem = ArtemisDialogueParentItem;
//# sourceMappingURL=ArtemisDialogueParentItem.js.map
