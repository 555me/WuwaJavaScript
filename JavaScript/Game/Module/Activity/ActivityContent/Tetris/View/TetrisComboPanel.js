"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.TetrisComboPanel = void 0;
const UE = require("ue"),
    AudioSystem_1 = require("../../../../../../Core/Audio/AudioSystem"),
    ConfigManager_1 = require("../../../../../Manager/ConfigManager"),
    UiPanelBase_1 = require("../../../../../Ui/Base/UiPanelBase"),
    LevelSequencePlayer_1 = require("../../../../Common/LevelSequencePlayer"),
    GridProxyAbstract_1 = require("../../../../Util/Grid/GridProxyAbstract"),
    GenericLayout_1 = require("../../../../Util/Layout/GenericLayout"),
    TerisDefine_1 = require("../TerisDefine");
let currentComboColorHex = "03DD5A";
class TetrisComboPanel extends UiPanelBase_1.UiPanelBase {
    constructor() {
        super(...arguments), this.CUC = void 0, this._Vf = void 0, this.pUC = () => new TetrisComboGemGrid
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UITexture],
            [1, UE.UIItem],
            [2, UE.UITexture],
            [3, UE.UIHorizontalLayout],
            [4, UE.UIItem],
            [5, UE.UIItem],
            [6, UE.UIArtText],
            [7, UE.UIItem],
            [8, UE.UIArtText]
        ]
    }
    OnStart() {
        this.CUC = new GenericLayout_1.GenericLayout(this.GetHorizontalLayout(3), this.pUC), this._Vf =
            new LevelSequencePlayer_1.LevelSequencePlayer(this.RootItem)
    }
    OnBeforeDestroy() {
        this._Vf?.Clear(), this._Vf = void 0
    }
    Refresh(e) {
        2 === e.GameMode && e.ClearedLines <= 1 && 0 === e.GemList.length ? (this.SetUiActive(!1), AudioSystem_1
            .AudioSystem.PostEvent(TerisDefine_1.NORMAL_EFX)) : (this.SetUiActive(!0), this.zFC(e), this
            .vUC(e.ClearedLines, e.IsBoardEmpty), this.pkC(e.ClearedLines, e.IsBoardEmpty), this.l3e(e
                .Score, e.GameMode), this.cFd(e.ComboCount), this.yUC(e.GemList))
    }
    zFC(e) {
        e.IsBoardEmpty ? this._Vf.PlayLevelSequenceByName("Yellow") : 4 <= e.ClearedLines ? this._Vf
            .PlayLevelSequenceByName("Red") : this._Vf.PlayLevelSequenceByName("Normal")
    }
    vUC(i, t) {
        var s = this.GetItem(1),
            r = this.GetTexture(2);
        if (s && r)
            if (i <= 1 && !t) s.SetUIActive(!1), AudioSystem_1.AudioSystem.PostEvent(TerisDefine_1.NORMAL_EFX);
            else {
                s.SetUIActive(!0);
                let e =
                "/Game/Aki/UI/UIResources/UiActivity/Image/Activity32/Cube/Main/T_FloatGood.T_FloatGood";
                t ? e =
                    "/Game/Aki/UI/UIResources/UiActivity/Image/Activity32/Cube/Main/T_FloatUnbelievable.T_FloatUnbelievable" :
                    4 <= i ? e =
                    "/Game/Aki/UI/UIResources/UiActivity/Image/Activity32/Cube/Main/T_FloatExcellent.T_FloatExcellent" :
                    3 <= i ? (e =
                        "/Game/Aki/UI/UIResources/UiActivity/Image/Activity32/Cube/Main/T_FloatGreat.T_FloatGreat",
                        AudioSystem_1.AudioSystem.PostEvent(TerisDefine_1.GREAT_EFX)) : 2 <= i && AudioSystem_1
                    .AudioSystem.PostEvent(TerisDefine_1.GREAT_EFX), this.SetTextureByPath(e, r)
            }
    }
    pkC(e, i) {
        let t = "03DD5A",
            s = "/Game/Aki/UI/UIResources/UiActivity/Image/Activity32/Cube/Main/T_FloatGoodBg.T_FloatGoodBg";
        i ? (t = "FFA800", s =
            "/Game/Aki/UI/UIResources/UiActivity/Image/Activity32/Cube/Main/T_FloatUnbelievableBg.T_FloatUnbelievableBg"
            ) : 4 <= e ? (t = "FF3000", s =
            "/Game/Aki/UI/UIResources/UiActivity/Image/Activity32/Cube/Main/T_FloatExcellentBg.T_FloatExcellentBg"
            ) : 3 <= e ? (s =
            "/Game/Aki/UI/UIResources/UiActivity/Image/Activity32/Cube/Main/T_FloatGreatBg.T_FloatGreatBg",
            t = "D200FF") : e <= 1 && (t = "FFFFFF", s =
            "/Game/Aki/UI/UIResources/UiActivity/Image/Activity32/Cube/Main/T_FloatDefaultBg.T_FloatDefaultBg"
            ), currentComboColorHex = t;
        i = UE.Color.FromHex(t);
        this.SetTextureByPath(s, this.GetTexture(0)), this.GetArtText(6)
            ?.SetColor(i)
    }
    l3e(e, i) {
        var t = this.GetItem(5),
            s = this.GetArtText(6);
        t && s && (t.SetUIActive(t = 2 !== i && 0 < e), t) && s.SetText("+" + e)
    }
    cFd(e) {
        var i = this.GetItem(7),
            t = this.GetArtText(8);
        i && t && (i.SetUIActive(i = 2 <= e), i) && t.SetText(e.toString())
    }
    yUC(e) {
        0 === e.length ? this.GetHorizontalLayout(3)
            .RootUIComp.SetUIActive(!1) : (this.GetHorizontalLayout(3)
                .RootUIComp.SetUIActive(!0), this.GetItem(5)
                .SetUIActive(!1), this.CUC.RefreshByData(e))
    }
}
exports.TetrisComboPanel = TetrisComboPanel;
class TetrisComboGemGrid extends GridProxyAbstract_1.GridProxyAbstract {
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UISprite],
            [1, UE.UISprite],
            [2, UE.UIArtText]
        ]
    }
    Refresh(e, i, t) {
        var s = ConfigManager_1.ConfigManager.ActivityTetrisConfig.GetGemConfig(e.GemId);
        s && (this.SetSpriteByPath(s.BgPath, this.GetSprite(0), !1), this.SetSpriteByPath(s.GemPath, this
                .GetSprite(1), !1), this.GetArtText(2)
            .SetText("+" + e.GetGemCount.toString()), this.GetArtText(2)
            ?.SetColor(UE.Color.FromHex(currentComboColorHex)))
    }
}
//# sourceMappingURL=TetrisComboPanel.js.map
