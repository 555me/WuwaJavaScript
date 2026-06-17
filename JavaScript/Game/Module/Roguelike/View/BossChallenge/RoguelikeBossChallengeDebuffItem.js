"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.RoguelikeBossChallengeDebuffItem = void 0;
const UE = require("ue"),
    ConfigManager_1 = require("../../../../Manager/ConfigManager"),
    UiManager_1 = require("../../../../Ui/UiManager"),
    LevelSequencePlayer_1 = require("../../../Common/LevelSequencePlayer"),
    GridProxyAbstract_1 = require("../../../Util/Grid/GridProxyAbstract"),
    LguiUtil_1 = require("../../../Util/LguiUtil");
class RoguelikeBossChallengeDebuffItem extends GridProxyAbstract_1.GridProxyAbstract {
    constructor() {
        super(...arguments), this.CurrentData = void 0, this.$pt = void 0, this.Lg0 = () => {
            this.CurrentData && UiManager_1.UiManager.OpenView("RoguelikeBossChallengeBuffDetailView", [this
                .CurrentData.BossId, this.CurrentData.Id
            ])
        }
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UISprite],
            [1, UE.UITexture],
            [2, UE.UIText],
            [3, UE.UIText],
            [4, UE.UIItem],
            [5, UE.UIButtonComponent],
            [6, UE.UIItem]
        ], this.BtnBindInfo = [
            [5, this.Lg0]
        ]
    }
    OnStart() {
        this.$pt = new LevelSequencePlayer_1.LevelSequencePlayer(this.RootItem)
    }
    Refresh(e, i, t) {
        this.CurrentData = e;
        var s = ConfigManager_1.ConfigManager.RoguelikeConfig?.GetRogueTowerBuffConfig(e.Id);
        s && (LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(2), s.Name), this.Pqe(s), this.SetTextureByPath(s
                .Icon, this.GetTexture(1)), this.GetItem(4)
            .SetUIActive(e.IsNew), this.GetItem(6)
            .SetUIActive(e.IsActive))
    }
    SetNewTipsVisible(e) {
        this.GetItem(4)
            .SetUIActive(e)
    }
    IsCurrentBossBuff(e) {
        return this.CurrentData?.BossId === e
    }
    PlayStartSequence() {
        this.$pt?.PlayOrReplaySequenceByName("Start")
    }
    GetDetailBtn() {
        return this.GetButton(5)
    }
    OnBeforeDestroy() {
        this.$pt?.Clear(), this.$pt = void 0, this.CurrentData = void 0
    }
    Pqe(e) {
        var i = this.CurrentData?.DescMode ?? 1,
            t = 0 === i ? e.BriefDesc : e.Describe,
            i = 0 === i ? e.BriefDescParam : e.DescParam;
        LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(3), t, ...i)
    }
}
exports.RoguelikeBossChallengeDebuffItem = RoguelikeBossChallengeDebuffItem;
//# sourceMappingURL=RoguelikeBossChallengeDebuffItem.js.map
