"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.SheriffQuestMarkItemView = void 0;
const UE = require("ue"),
    Vector2D_1 = require("../../../../../Core/Utils/Math/Vector2D"),
    PublicUtil_1 = require("../../../../Common/PublicUtil"),
    ConfigManager_1 = require("../../../../Manager/ConfigManager"),
    ModelManager_1 = require("../../../../Manager/ModelManager"),
    ConfigMarkItemView_1 = require("./ConfigMarkItemView"),
    FONT_SIZE = 36;
class SheriffQuestMarkItemView extends ConfigMarkItemView_1.ConfigMarkItemView {
    constructor(e) {
        super(e), this.fI0 = Vector2D_1.Vector2D.Create(0, -60)
    }
    OnViewRefresh() {
        super.OnViewRefresh();
        var e = this.Holder,
            r = e.MarkId,
            r = ConfigManager_1.ConfigManager.SheriffConfig?.GetQuestConfigByMarkId(r);
        this.MarkItemNameHandle.SetName({
            Txt: PublicUtil_1.PublicUtil.GetConfigTextByKey(ModelManager_1.ModelManager.QuestNewModel
                .GetQuestConfig(r.QuestId)
                .TidName),
            FontSize: FONT_SIZE,
            AnchorOffset: this.fI0.ToUeVector2D(),
            OutlineSize: 2,
            OutlineColor: UE.Color.FromHex("#292929")
        }), this.MarkItemNameHandle.SetVisible(e.IsInShowRange), this.Holder.NeedPlayStartSequence && (this
            .Holder.NeedPlayStartSequence = !1, this.LevelSequencePlayer?.PlayLevelSequenceByName("Start"))
    }
}
exports.SheriffQuestMarkItemView = SheriffQuestMarkItemView;
//# sourceMappingURL=SheriffQuestMarkItemView.js.map
