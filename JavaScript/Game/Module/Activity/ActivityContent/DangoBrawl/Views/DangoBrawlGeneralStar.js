"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.DangoBrawlGeneralStar = void 0;
const UE = require("ue");
UiPanelBase_1 = require("../../../../../Ui/Base/UiPanelBase");
UiSequencePlayer_1 = require("../../../../../Ui/Base/UiSequencePlayer");
DangoBrawlDefine_1 = require("../DangoBrawlDefine");
class DangoBrawlGeneralStar extends UiPanelBase_1.UiPanelBase
{
    constructor()
    {
        super(...arguments);
        this.$pt = void 0;
        this.xqS = void 0;
        this._cr = e =>
        {
            e === DangoBrawlDefine_1.DangoBrawlSeqKey.BackpackStarActive && (this.xqS?.(); this.xqS = void 0)
        }
    }
    OnRegisterComponent()
    {
        this.ComponentRegisterInfos = [[0, UE.UIItem], [1, UE.UIItem]]
    }
    OnStart()
    {
        this.Lio()
    }
    OnBeforeDestroy()
    {
        this.jyr()
    }
    Lio()
    {
        this.jyr();
        var e = this.GetRootItem();
        void 0 !== e && (this.$pt = new UiSequencePlayer_1.UiSequencePlayer(e); this.$pt.BindOnEndSequenceEvent(this._cr))
    }
    jyr()
    {
        this.$pt?.Clear();
        this.$pt = void 0;
        this.xqS = void 0
    }
    PlayActiveSeq(e = void 0)
    {
        void 0 === this.$pt ? e?.() : (this.xqS = e; this.$pt.PlaySequence(DangoBrawlDefine_1.DangoBrawlSeqKey.BackpackStarActive))
    }
    SetUiRelativeLocation(e)
    {
        this.RootItem?.SetUIRelativeLocation(new UE.Vector(e.X, e.Y, 0))
    }
    SetStarVisible(e)
    {
        this.GetItem(1)?.SetUIActive(e)
    }
}
exports.DangoBrawlGeneralStar = DangoBrawlGeneralStar;
//# sourceMappingURL=DangoBrawlGeneralStar.js.map
