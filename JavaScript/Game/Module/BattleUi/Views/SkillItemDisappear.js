"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.SkillItemDisappear = void 0;
const UE = require("ue");
ResourceSystem_1 = require("../../../../Core/Resource/ResourceSystem");
UiPanelBase_1 = require("../../../Ui/Base/UiPanelBase");
UiSequencePlayer_1 = require("../../../Ui/Base/UiSequencePlayer");
DISAPPEAR_ANIMATION_NAME = "FadeOut";
class SkillItemDisappear extends UiPanelBase_1.UiPanelBase
{
    constructor(i, s)
    {
        super();
        this.$pt = void 0;
        this.Uai = !1;
        this.SvS = void 0;
        this.MvS = void 0;
        this.EvS = void 0;
        this.xst = void 0;
        this.IvS = !1;
        this.frt = void 0;
        this._cr = i =>
        {
            i === DISAPPEAR_ANIMATION_NAME && this.MvS?.()
        };
        this.xst = s;
        this.CreateByResourceIdAsync("UiItem_FightSkill_WaterBox", i)
    }
    OnRegisterComponent()
    {
        this.ComponentRegisterInfos = [[0, UE.UITexture]]
    }
    OnStart()
    {
        this.$pt = new UiSequencePlayer_1.UiSequencePlayer(this.RootItem);
        this.$pt.BindOnEndSequenceEvent(this._cr);
        this.Uai = !0;
        this.TvS();
        this.IvS || this.RvS()
    }
    OnBeforeDestroy()
    {
        void 0 !== this.frt && (ResourceSystem_1.ResourceSystem.CancelAsyncLoad(this.frt); this.frt = void 0);
        this.IvS = !1;
        this.$pt?.Clear();
        this.$pt = void 0;
        this.MvS = void 0;
        this.EvS = void 0;
        this.SvS = void 0, super.OnBeforeDestroy()
    }
    TvS()
    {
        if (this.xst)
        {
            var i = this.xst;
            const t = this.GetTexture(0);
            if (t)
            {
                t.SetUIActive(!1);
                let s = !(this.IvS = !0);
                i = ResourceSystem_1.ResourceSystem.LoadAsync(i, UE.Texture; i =>
                {
                    s = !0;
                    this.IvS = !1;
                    this.frt = void 0;
                    this.IsDestroyOrDestroying || (t.IsValid() && (i?.IsValid() && t.SetTexture(i); t.SetUIActive(!0)); this.RvS())
                }, 103);
                s || i === ResourceSystem_1.ResourceSystem.InvalidId || (this.frt = i)
            }
        }
    }
    RvS()
    {
        var i;
        void 0 !== this.SvS && (i = this.SvS; this.SvS = void 0; this.LvS(i))
    }
    SetOnDisappearFinishedCallback(i)
    {
        this.MvS = i
    }
    SetOnDisappearStartCallback(i)
    {
        this.EvS = i
    }
    SetDisappear(i)
    {
        !this.Uai || this.IvS ? this.SvS = i : this.LvS(i)
    }
    LvS(i)
    {
        i ? (this.SetUiActive(!0); this.EvS?.(); this.$pt?.PlayOrReplaySequenceByName(DISAPPEAR_ANIMATION_NAME)) : (this.$pt?.StopSequenceByKey(DISAPPEAR_ANIMATION_NAME, !1, !1); this.SetUiActive(!1))
    }
}
exports.SkillItemDisappear = SkillItemDisappear;
//# sourceMappingURL=SkillItemDisappear.js.map
