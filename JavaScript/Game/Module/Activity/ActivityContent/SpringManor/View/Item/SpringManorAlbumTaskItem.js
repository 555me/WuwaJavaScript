"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.SpringManorAlbumTaskItem = exports.AlbumTaskData = void 0;
const UE = require("ue"),
    ConfigManager_1 = require("../../../../../../Manager/ConfigManager"),
    GridProxyAbstract_1 = require("../../../../../Util/Grid/GridProxyAbstract");
class AlbumTaskData {
    constructor() {
        this.ConfigId = 0, this.State = 0, this.IsFollowing = !1, this.IsMainQuest = !1, this.Type = 2
    }
}
exports.AlbumTaskData = AlbumTaskData;
class SpringManorAlbumTaskItem extends GridProxyAbstract_1.GridProxyAbstract {
    constructor() {
        super(...arguments), this.Yco = void 0, this.Pe = void 0, this.wyg = 2, this.Xy = 0, this.eTt = () => {
            this.Yco && this.Pe && this.Yco(this.Pe, this.Xy)
        }
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIExtendToggle],
            [1, UE.UIText],
            [2, UE.UISprite],
            [3, UE.UIItem],
            [4, UE.UISprite],
            [5, UE.UISprite]
        ], this.BtnBindInfo = [
            [0, this.eTt]
        ]
    }
    SetToggleCallBack(t) {
        this.Yco = t
    }
    OnSelected(t) {
        this.SetSelectedState(!0)
    }
    OnDeselected(t) {
        this.SetSelectedState(!1)
    }
    Refresh(t, s, i) {
        this.Pe = t, this.Xy = i;
        var e, a, i = ConfigManager_1.ConfigManager.SpringManorConfig?.GetSpringManorBookItemById(t.ConfigId);
        i && (this.wyg = t.Type, this.SetSelectedState(s), s = 1 === t.State, e = 2 === t.State, s || e ? this
            .GetText(1)
            ?.ShowTextNew(i.DescriptionTitle) : (a = 0 < i.GuideTitle?.length, this.GetText(1)
                ?.ShowTextNew(a ? i.GuideTitle : i.DescriptionTitle)), this.GetSprite(4)
            ?.SetUIActive(t.IsFollowing), t.IsFollowing && (a = ConfigManager_1.ConfigManager
                .UiResourceConfig.GetResourcePath(t.IsMainQuest ? "SP_IconTaskZhuXian" :
                    "SP_IconTaskYaoYue"), this.SetSpriteByPath(a, this.GetSprite(4), !1)), this.GetSprite(5)
            ?.SetUIActive(s || e), this.GetItem(3)
            ?.SetUIActive(s))
    }
    SetSelectedState(t) {
        this.GetExtendToggle(0)
            ?.SetToggleState(t ? 1 : 0), this.Pyg(t)
    }
    Pyg(t) {
        let s = void 0;
        0 === this.wyg ? s = ConfigManager_1.ConfigManager.UiResourceConfig?.GetResourcePath(t ?
            "SP_AlbumTabBIconASel" : "SP_AlbumTabBIconANml") : 1 === this.wyg && (s = ConfigManager_1
            .ConfigManager.UiResourceConfig?.GetResourcePath(t ? "SP_AlbumTabBIconBNml" :
                "SP_AlbumTabBIconBSel")), s && this.SetSpriteByPath(s, this.GetSprite(2), !1, void 0,
    () => {
            this.GetSprite(2)
                .GetOwner()
                .GetComponentByClass(UE.UIExtendToggleSpriteTransition.StaticClass())
                .SetAllStateSprite(this.GetSprite(2)
                    .GetSprite())
        })
    }
}
exports.SpringManorAlbumTaskItem = SpringManorAlbumTaskItem;
//# sourceMappingURL=SpringManorAlbumTaskItem.js.map
