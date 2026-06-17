"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.MotorcycleArrowCollectionItem = void 0;
const UE = require("ue"),
    ConfigManager_1 = require("../../../../Manager/ConfigManager"),
    UiPanelBase_1 = require("../../../../Ui/Base/UiPanelBase"),
    LevelSequencePlayer_1 = require("../../../Common/LevelSequencePlayer"),
    LguiUtil_1 = require("../../../Util/LguiUtil");
class MotorcycleArrowCollectionItem extends UiPanelBase_1.UiPanelBase {
    constructor() {
        super(...arguments), this.CollectionData = void 0, this.TextureQualityBg = void 0, this.TextTitle =
            void 0, this.TextureIcon = void 0, this.TextCollectionType = void 0, this.SpriteTypeIcon = void 0,
            this.TextCollectionDesc = void 0, this.LockItem = void 0, this.$pt = void 0, this.OnSelectCallback =
            void 0, this.OnClickToggleRoot = i => {
                this.OnSelectCallback?.(this.CollectionData)
            }
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIExtendToggle],
            [1, UE.UITexture],
            [2, UE.UIText],
            [3, UE.UITexture],
            [4, UE.UIText],
            [5, UE.UISprite],
            [6, UE.UIText],
            [7, UE.UIItem]
        ], this.BtnBindInfo = [
            [0, this.OnClickToggleRoot]
        ]
    }
    async OnBeforeStartAsync() {
        await super.OnBeforeStartAsync(), this.TextTitle = this.GetText(2), this.TextCollectionType = this
            .GetText(4), this.SpriteTypeIcon = this.GetSprite(5), this.TextCollectionDesc = this.GetText(6),
            this.TextureIcon = this.GetTexture(3), this.TextureQualityBg = this.GetTexture(1), this.LockItem =
            this.GetItem(7), this.LockItem.SetUIActive(!1), this.$pt = new LevelSequencePlayer_1
            .LevelSequencePlayer(this.RootItem)
    }
    OnBeforeShow() {
        this.$pt.PlaySequencePurely("Start")
    }
    UpdateData(i, t) {
        this.CollectionData = i, this.i8u(), this.elg(), t && this.$pt.PlaySequencePurely("Start")
    }
    i8u() {
        var i = this.CollectionData.Config.Quality,
            i = ConfigManager_1.ConfigManager.MotorFightConfig.GetMotorFightQuality(i);
        this.SetTextureByPath(i.DetailCardBg, this.TextureQualityBg)
    }
    elg() {
        var i = this.CollectionData.Config,
            t = (this.GetText(2)
                .ShowTextNew(i.Name), LguiUtil_1.LguiUtil.SetLocalTextNew(this.TextCollectionDesc, i.Desc, ...i
                    .DescParam), ConfigManager_1.ConfigManager.MotorcycleArrowConfig
                .GetCollectionTypeConfigById(i.Type));
        this.TextCollectionType.ShowTextNew(t.Name), this.SetSpriteByPath(t.Icon, this.SpriteTypeIcon, !1), this
            .SetTextureByPath(i.IconBig, this.TextureIcon)
    }
    SetTextureBgByResId(i, t) {
        i = ConfigManager_1.ConfigManager.UiResourceConfig.GetResourcePath(i);
        this.SetTextureByPath(i, t)
    }
    SetSelect(i) {
        this.GetExtendToggle(0)
            ?.SetToggleStateForce(i ? 1 : 0, !1)
    }
}
exports.MotorcycleArrowCollectionItem = MotorcycleArrowCollectionItem;
//# sourceMappingURL=MotorcycleArrowCollectionItem.js.map
