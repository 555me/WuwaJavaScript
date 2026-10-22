"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.MatchThreePopupEnvInfoItem = exports.MatchThreePopupTileInfoItem = void 0;
const UE = require("ue");
LevelSequencePlayer_1 = require("../../../../Common/LevelSequencePlayer");
GridProxyAbstract_1 = require("../../../../Util/Grid/GridProxyAbstract");
LguiUtil_1 = require("../../../../Util/LguiUtil");
TIP_SEQUENCE_NAME = "Tip";
class MatchThreePopupTileInfoItem extends GridProxyAbstract_1.GridProxyAbstract
{
    constructor()
    {
        super(...arguments);
        this.$pt = void 0
    }
    OnRegisterComponent()
    {
        this.ComponentRegisterInfos = [[0, UE.UIButtonComponent], [1, UE.UIText], [2, UE.UIText], [3, UE.UISprite]]
    }
    OnStart()
    {
        this.$pt = new LevelSequencePlayer_1.LevelSequencePlayer(this.O_M())
    }
    OnBeforeDestroy()
    {
        this.$pt?.Clear();
        this.$pt = void 0
    }
    O_M()
    {
        var t = this.GetButton(0)?.RootUIComp;
        e = this.GetRootItem();
        return this.q_M(t, TIP_SEQUENCE_NAME) || this.q_M(t, "Start") ? t : this.q_M(e, TIP_SEQUENCE_NAME) || this.q_M(e, "Start") ? e : t ?? e
    }
    q_M(t, e)
    {
        return !!t?.IsValid() && !!t.LevelSequences?.Get(e)
    }
    Refresh(t)
    {
        LguiUtil_1.LguiUtil.TrySetLocalTextNew(this.GetText(1), t.Name), LguiUtil_1.LguiUtil.TrySetLocalTextNew(this.GetText(2), t.Desc);
        this.Kbe(t.IconPath);
        this.ResetHighlight()
    }
    PlayStartSequence()
    {
        this.$pt?.PlayOrReplaySequenceByName("Start")
    }
    PlayHighlight()
    {
        this.$pt?.PlayOrReplaySequenceByName(TIP_SEQUENCE_NAME)
    }
    ResetHighlight()
    {
        this.$pt?.StopSequenceByKey(TIP_SEQUENCE_NAME, !1, !0)
    }
    GetNavigationItem()
    {
        return this.GetButton(0)?.RootUIComp ?? this.GetRootItem()
    }
    Kbe(t)
    {
        var e = this.GetSprite(3);
        e && this.TrySetSpriteByPath(t || void 0, e, !1)
    }
}
exports.MatchThreePopupTileInfoItem = MatchThreePopupTileInfoItem;
class MatchThreePopupEnvInfoItem extends GridProxyAbstract_1.GridProxyAbstract
{
    constructor()
    {
        super(...arguments);
        this.$pt = void 0
    }
    OnRegisterComponent()
    {
        this.ComponentRegisterInfos = [[0, UE.UIButtonComponent], [1, UE.UIText], [2, UE.UIText], [3, UE.UIText]]
    }
    OnStart()
    {
        this.$pt = new LevelSequencePlayer_1.LevelSequencePlayer(this.O_M())
    }
    OnBeforeDestroy()
    {
        this.$pt?.Clear();
        this.$pt = void 0
    }
    O_M()
    {
        var t = this.GetButton(0)?.RootUIComp;
        e = this.GetRootItem();
        return this.q_M(t, TIP_SEQUENCE_NAME) || this.q_M(t, "Start") ? t : this.q_M(e, TIP_SEQUENCE_NAME) || this.q_M(e, "Start") ? e : t ?? e
    }
    q_M(t, e)
    {
        return !!t?.IsValid() && !!t.LevelSequences?.Get(e)
    }
    Refresh(t)
    {
        LguiUtil_1.LguiUtil.TrySetLocalTextNew(this.GetText(1), t.Name), LguiUtil_1.LguiUtil.TrySetLocalTextNew(this.GetText(2), t.Desc), LguiUtil_1.LguiUtil.TrySetLocalTextNew(this.GetText(3), t.AddDesc);
        this.ResetHighlight()
    }
    PlayStartSequence()
    {
        this.$pt?.PlayOrReplaySequenceByName("Start")
    }
    PlayHighlight()
    {
        this.$pt?.PlayOrReplaySequenceByName(TIP_SEQUENCE_NAME)
    }
    ResetHighlight()
    {
        this.$pt?.StopSequenceByKey(TIP_SEQUENCE_NAME, !1, !0)
    }
    GetNavigationItem()
    {
        return this.GetButton(0)?.RootUIComp ?? this.GetRootItem()
    }
}
exports.MatchThreePopupEnvInfoItem = MatchThreePopupEnvInfoItem;
//# sourceMappingURL=MatchThreePopupInfoItem.js.map
