"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.SpringManorBrochureItem = exports.BrochureItemData = void 0;
const UE = require("ue"),
    LocalStorage_1 = require("../../../../../../Common/LocalStorage"),
    LocalStorageDefine_1 = require("../../../../../../Common/LocalStorageDefine"),
    ConfigManager_1 = require("../../../../../../Manager/ConfigManager"),
    LevelSequencePlayer_1 = require("../../../../../Common/LevelSequencePlayer"),
    GridProxyAbstract_1 = require("../../../../../Util/Grid/GridProxyAbstract");
class BrochureItemData {
    constructor() {
        this.ConfigId = 0, this.State = 0, this.Index = 0
    }
}
exports.BrochureItemData = BrochureItemData;
class SpringManorBrochureItem extends GridProxyAbstract_1.GridProxyAbstract {
    constructor() {
        super(...arguments), this.Yco = void 0, this.hNg = void 0, this.Pe = void 0, this.QOf = void 0, this
            .$pt = void 0, this.AIf = (e, t) => {
                "Sequence_Brochure_Unlock" === t && this.Pe && this.Refresh(this.Pe, !1, 0)
            }, this.eTt = () => {
                this.Yco && this.Yco(this.Pe)
            }, this.qOe = () => {
                this.hNg && this.hNg(this.Pe)
            }
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIButtonComponent],
            [1, UE.UITexture],
            [2, UE.UIItem],
            [3, UE.UIButtonComponent],
            [4, UE.UISprite],
            [5, UE.UIText]
        ], this.BtnBindInfo = [
            [0, this.eTt],
            [3, this.qOe]
        ]
    }
    OnStart() {
        this.RootActor?.OnSequencePlayEvent.Bind(this.AIf), this.$pt = new LevelSequencePlayer_1
            .LevelSequencePlayer(this.RootItem)
    }
    SetToggleCallBack(e) {
        this.Yco = e
    }
    SetClickGetButtonCallBack(e) {
        this.hNg = e
    }
    Refresh(e, t, i) {
        let r = (this.Pe = e)
            .State;
        1 === r && this.QXg(this.Pe.ConfigId) && (r = 0);
        var s, o, h = ConfigManager_1.ConfigManager.SpringManorConfig?.GetSpringManorBookItemById(e.ConfigId);
        h && (s = (o = 0 === r) ? h.LockIcon : h.UnlockIcon, this.TrySetTextureByPath(s, this.GetTexture(1)),
            this.QOf || (this.QOf = this.GetTexture(1)
                .GetOwner()
                .GetComponentByClass(UE.UITextureTransitionComponent.StaticClass())), this
            .SetTextureTransitionByPath(s, this.QOf), this.GetItem(2)
            ?.SetUIActive(o), this.GetButton(3)
            ?.RootUIComp?.SetUIActive(1 === r), o ? (s = 0 < h.GuideTitle?.length, this.GetText(5)
                ?.ShowTextNew(s ? h.GuideTitle : h.DescriptionTitle)) : this.GetText(5)
            ?.ShowTextNew(h.DescriptionTitle), o = ConfigManager_1.ConfigManager.UiResourceConfig
            .GetResourcePath("SP_BrochureSort0" + (e.Index + 1)), this.SetSpriteByPath(o, this.GetSprite(4),
                !1), this.d5g(1 === r))
    }
    d5g(e) {
        e ? this.$pt?.PlayLevelSequenceByName("Gift_Loop") : this.$pt?.StopSequenceByKey("Gift_Loop")
    }
    QXg(e) {
        var t = LocalStorage_1.LocalStorage.GetPlayer(LocalStorageDefine_1.ELocalStoragePlayerKey
            .SpringManorBrochureUnlockSequencePlayed);
        return !t || !t.has(e)
    }
    CheckPlayUnlockSequence() {
        var e;
        this.Pe && 1 === this.Pe.State && !(e = LocalStorage_1.LocalStorage.GetPlayer(LocalStorageDefine_1
                .ELocalStoragePlayerKey.SpringManorBrochureUnlockSequencePlayed) ?? new Set)
            ?.has(this.Pe.ConfigId) && (e.add(this.Pe.ConfigId), LocalStorage_1.LocalStorage.SetPlayer(
                    LocalStorageDefine_1.ELocalStoragePlayerKey.SpringManorBrochureUnlockSequencePlayed, e),
                this.$pt?.PlayLevelSequenceByName("Unlock", !1))
    }
}
exports.SpringManorBrochureItem = SpringManorBrochureItem;
//# sourceMappingURL=SpringManorBrochureItem.js.map
