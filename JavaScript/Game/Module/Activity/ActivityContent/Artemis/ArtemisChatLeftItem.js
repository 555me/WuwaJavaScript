"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.ArtemisChatLeftItem = void 0;
const UE = require("ue"),
    CommonParamById_1 = require("../../../../../Core/Define/ConfigCommon/CommonParamById"),
    ResourceSystem_1 = require("../../../../../Core/Resource/ResourceSystem"),
    ConfigManager_1 = require("../../../../Manager/ConfigManager"),
    ModelManager_1 = require("../../../../Manager/ModelManager"),
    UiPanelBase_1 = require("../../../../Ui/Base/UiPanelBase"),
    LevelSequencePlayer_1 = require("../../../Common/LevelSequencePlayer"),
    InfoDisplayController_1 = require("../../../InfoDisplay/InfoDisplayController");
class ArtemisChatLeftItem extends UiPanelBase_1.UiPanelBase {
    constructor() {
        super(...arguments), this.nlf = void 0, this.SPe = void 0, this.AIf = (e, t) => {
            "Dele_M" === t && (this.RIf(!1), this.Ouf(this.nlf, !1))
        }, this.slf = () => {
            this.nlf && (ModelManager_1.ModelManager.InfoDisplayModel.SetCurrentOpenInformationTexture(this
                .nlf), InfoDisplayController_1.InfoDisplayController.OpenInfoDisplayImgView())
        }
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIText],
            [1, UE.UITexture],
            [2, UE.UIText],
            [3, UE.UISizeControlByOther],
            [4, UE.UIText],
            [5, UE.UISprite],
            [6, UE.UITexture],
            [7, UE.UIItem],
            [8, UE.UIButtonComponent],
            [9, UE.UITexture],
            [10, UE.UISprite]
        ], this.BtnBindInfo = [
            [8, this.slf]
        ]
    }
    OnStart() {
        this.SPe = new LevelSequencePlayer_1.LevelSequencePlayer(this.RootItem), this.RootActor
            ?.OnSequencePlayEvent.Bind(this.AIf), this.GetText(0)
            ?.SetUIActive(!1), this.GetSprite(5)
            ?.SetUIActive(!1), this.GetItem(7)
            ?.SetUIActive(!1), this.GetSprite(6)
            ?.SetUIActive(!1)
    }
    OnBeforeDestroy() {
        this.RootActor?.OnSequencePlayEvent.Unbind(), this.SPe?.Clear(), this.SPe = void 0
    }
    SetContent(e) {
        var t;
        e && (t = CommonParamById_1.configCommonParamById.GetStringConfig("ArtemisChatHeadIconPath"), this.VHf(
                t, 1), (t = CommonParamById_1.configCommonParamById.GetStringConfig(
            "ArtemisChatHeadName")) && 0 < t?.length && this.GetText(2)
            ?.ShowTextNew(t), this.GetUiSizeControlByOther(3)
            .GetRootComponent()
            .SetUIActive(0 < e.Content?.length), this.Idg(e.Content), this.nlf = e.PicturePath, t = !!(e
                .PicturePath && 0 < e.PicturePath?.length), this.GetButton(8)
            ?.RootUIComp.SetUIActive(t), e.IsLock && this.SPe?.PlayLevelSequenceByName("Start"), this.RIf(e
                .IsLock), this.GetSprite(10)
            ?.SetAlpha(e.IsShowEffect ? 1 : 0), t) && this.Ouf(this.nlf, e.IsShowEffect)
    }
    Idg(e) {
        e && 0 < e?.length && (this.GetText(4)
            ?.ShowTextNew(e), this.GetText(4)
            ?.SetAlpha(1))
    }
    VHf(e, t) {
        e = e && 0 < e?.length ? e : void 0;
        this.TrySetTextureByPath(e, this.GetTexture(t))
    }
    async Ouf(e, t) {
        t ? (t = ConfigManager_1.ConfigManager.UiResourceConfig?.GetResourcePath("MI_GlitchAimisPhoto")) &&
            await this.SetTextureCustomMaterialAsync(t, this.GetTexture(9)) : this.GetTexture(9)
            ?.SetCustomUIMaterial(void 0), this.VHf(e, 9)
    }
    RIf(e) {
        e ? (e = ConfigManager_1.ConfigManager.UiResourceConfig?.GetResourcePath("MI_GlitchAimisText")) &&
            ResourceSystem_1.ResourceSystem.LoadAsync(e, UE.MaterialInterface, e => {
                this.GetText(4)
                    ?.SetCustomUIMaterial(e)
            }, 102, this.MemoryTag) : this.GetText(4)
            ?.SetCustomUIMaterial(void 0)
    }
    PlayFixDoneLevelSequence() {
        this.SPe?.PlayLevelSequenceByName("Fix_Done")
    }
}
exports.ArtemisChatLeftItem = ArtemisChatLeftItem;
//# sourceMappingURL=ArtemisChatLeftItem.js.map
