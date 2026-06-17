"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.RoguelikePopularEntryItem = void 0;
const UE = require("ue"),
    ConfigManager_1 = require("../../../../Manager/ConfigManager"),
    ModelManager_1 = require("../../../../Manager/ModelManager"),
    LevelSequencePlayer_1 = require("../../../Common/LevelSequencePlayer"),
    GridProxyAbstract_1 = require("../../../Util/Grid/GridProxyAbstract");
class RoguelikePopularEntryItem extends GridProxyAbstract_1.GridProxyAbstract {
    constructor() {
        super(...arguments), this.HLn = void 0, this.Pe = void 0, this.SPe = void 0, this.IsValid = !0, this
            .y2C = e => {
                this.HLn?.OnClickEntry?.(1 === e, this.Pe)
            }, this.EUt = (e, t) => {
                this.GetExtendToggle(0)
                    .SetToggleState(e ? 1 : 0, t)
            }
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIExtendToggle],
            [1, UE.UITexture],
            [2, UE.UITexture],
            [3, UE.UISprite],
            [4, UE.UIItem],
            [5, UE.UIItem]
        ], this.IsValid && (this.BtnBindInfo = [
            [0, this.y2C]
        ])
    }
    OnStart() {
        this.SPe = new LevelSequencePlayer_1.LevelSequencePlayer(this.RootItem), this.GetItem(4)
            .SetUIActive(!0), this.HLn = ModelManager_1.ModelManager.RoguelikeModel.GetEntranceViewModel()
    }
    Refresh(e, t, i) {
        (this.Pe = e)
        .SetEntryToggleState = this.EUt;
        var s = e.GetConfig()
            .Icon,
            r = s.includes("Atlas"),
            h = this.GetTexture(2),
            a = (h.SetUIActive(!r), this.GetSprite(3)),
            r = (a.SetUIActive(r), r ? this.SetSpriteByPath(s, a, !1) : this.SetTextureByPath(s, h), this.HLn
                .GetEntryDataActiveState(e)),
            a = this.HLn.EntriesDataGroupMap.get(e.GroupId)
            .IsUnlock,
            s = ConfigManager_1.ConfigManager.RoguelikeConfig.GetRogueHotEntryTypeConfig(e.Type),
            h = UE.Color.FromHex(s.ArrowColor);
        this.GetTexture(1)
            .SetColor(h), this.GetItem(5)
            .SetUIActive(!a), this.SetActiveState(r)
    }
    OnBeforeDestroy() {
        this.Pe && (this.Pe.SetEntryToggleState = void 0)
    }
    SetEmpty() {
        this.GetExtendToggle(0)
            .RootUIComp.SetUIActive(!1), this.SetUiActive(!0)
    }
    SetActiveState(e) {
        this.SPe.StopPlayingSequence(!1, !0), this.SPe.PlayOrReplaySequenceByName(e ? "True" : "False")
    }
    SetFocusState(e) {}
}
exports.RoguelikePopularEntryItem = RoguelikePopularEntryItem;
//# sourceMappingURL=RoguelikePopularEntryItem.js.map
