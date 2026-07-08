"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.SheriffQuestMarkItemView = void 0;
const UE = require("ue");
Vector2D_1 = require("../../../../../Core/Utils/Math/Vector2D");
PublicUtil_1 = require("../../../../Common/PublicUtil");
ModelManager_1 = require("../../../../Manager/ModelManager");
ConfigMarkItemView_1 = require("./ConfigMarkItemView");
FONT_SIZE = 36;
class SheriffQuestMarkItemView extends ConfigMarkItemView_1.ConfigMarkItemView
{
    constructor(e)
    {
        super(e);
        this.fI0 = Vector2D_1.Vector2D.Create(0, -60)
    }
    OnViewRefresh()
    {
        super.OnViewRefresh();
        var e = this.Holder;
        this.MarkItemNameHandle.SetName(
        {
            Txt: PublicUtil_1.PublicUtil.GetConfigTextByKey(ModelManager_1.ModelManager.QuestNewModel.GetQuestConfig(e.QuestId).TidName),
            FontSize: FONT_SIZE,
            AnchorOffset: this.fI0.ToUeVector2D(),
            OutlineSize: 2,
            OutlineColor: UE.Color.FromHex("#292929")
        });
        this.Holder.NeedPlayStartSequence && (this.Holder.NeedPlayStartSequence = !1; this.Holder.NeedPlayShowOrHideSeq = void 0; this.LevelSequencePlayer?.StopCurrentSequence(); this.LevelSequencePlayer?.PlayLevelSequenceByName("Start"))
    }
    OnSafeUpdate(e, t, i)
    {
        var r = 100 * ModelManager_1.ModelManager.WorldMapModel.MapScale > this.Holder.TextVisibleScale;
        this.MarkItemNameHandle.SetVisible(r)
    }
}
exports.SheriffQuestMarkItemView = SheriffQuestMarkItemView;
//# sourceMappingURL=SheriffQuestMarkItemView.js.map
