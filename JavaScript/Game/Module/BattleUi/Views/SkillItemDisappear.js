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
        this._1S = void 0;
        this.u1S = void 0;
        this.c1S = void 0;
        this.xst = void 0;
        this.d1S = !1;
        this.frt = void 0;
        this._cr = i =>
        {
            i === DISAPPEAR_ANIMATION_NAME && this.u1S?.()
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
        this.m1S();
        this.d1S || this.g1S()
    }
    OnBeforeDestroy()
    {
        void 0 !== this.frt && (ResourceSystem_1.ResourceSystem.CancelAsyncLoad(this.frt); this.frt = void 0);
        this.d1S = !1;
        this.$pt?.Clear();
        this.$pt = void 0;
        this.u1S = void 0;
        this.c1S = void 0;
        this._1S = void 0, super.OnBeforeDestroy()
    }
    m1S()
    {
        if (this.xst)
        {
            var i = this.xst;
            const t = this.GetTexture(0);
            if (t)
            {
                t.SetUIActive(!1);
                let s = !(this.d1S = !0);
                i = ResourceSystem_1.ResourceSystem.LoadAsync(i, UE.Texture; i =>
                {
                    s = !0;
                    this.d1S = !1;
                    this.frt = void 0;
                    this.IsDestroyOrDestroying || (t.IsValid() && (i?.IsValid() && t.SetTexture(i); t.SetUIActive(!0)); this.g1S())
                }, 103);
                s || i === ResourceSystem_1.ResourceSystem.InvalidId || (this.frt = i)
            }
        }
    }
    g1S()
    {
        var i;
        void 0 !== this._1S && (i = this._1S; this._1S = void 0; this.f1S(i))
    }
    SetOnDisappearFinishedCallback(i)
    {
        this.u1S = i
    }
    SetOnDisappearStartCallback(i)
    {
        this.c1S = i
    }
    SetDisappear(i)
    {
        !this.Uai || this.d1S ? this._1S = i : this.f1S(i)
    }
    f1S(i)
    {
        i ? (this.SetUiActive(!0); this.c1S?.(); this.$pt?.PlayOrReplaySequenceByName(DISAPPEAR_ANIMATION_NAME)) : (this.$pt?.StopSequenceByKey(DISAPPEAR_ANIMATION_NAME, !1, !1); this.SetUiActive(!1))
    }
}
exports.SkillItemDisappear = SkillItemDisappear;
//# sourceMappingURL=SkillItemDisappear.js.map
