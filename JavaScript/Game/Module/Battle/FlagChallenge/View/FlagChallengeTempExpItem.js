"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.FlagChallengeTempExpItem = void 0;
const UE = require("ue");
UiPanelBase_1 = require("../../../../Ui/Base/UiPanelBase");
FlagChallengeDefine_1 = require("../../../FlagChallenge/FlagChallengeDefine");
class FlagChallengeTempExpItem extends UiPanelBase_1.UiPanelBase
{

    constructor()
    {

        super(...arguments);
        this.ZH1 = void 0;
        this.e$1 = void 0;
        this.qgu = void 0;
        this.$W1 = void 0;
        this.Xy = 0;
        this.cvl = 0;
        this.t$1 = !1;
        this.i$1 = !1;
        this.Ggu = !1
    }
    OnRegisterComponent()
    {

        this.ComponentRegisterInfos = [[0, UE.UISprite], [1, UE.UIItem], [2, UE.UIItem], [3, UE.UIItem], [4, UE.UIItem]]
    }
    OnStart()
    {

        super.OnStart();
        this.SetUiActive(!1);
        var i = this.GetItem(1)?.GetOwner()?.K2_GetComponentsByClass(UE.LGUIPlayTweenComponent.StaticClass());
        if (i)
            for (let t = 0; t < i?.Num(); t++)
            {

                var s = i.Get(t);
                this.ZH1 || (this.ZH1 = []);
                this.ZH1.push(s)
            }
        var e = this.GetItem(2)?.GetOwner()?.K2_GetComponentsByClass(UE.LGUIPlayTweenComponent.StaticClass());
        if (e)
            for (let t = 0; t < e?.Num(); t++)
            {

                var h = e.Get(t);
                this.e$1 || (this.e$1 = []);
                this.e$1.push(h)
            }
        var a = this.GetItem(4)?.GetOwner()?.K2_GetComponentsByClass(UE.LGUIPlayTweenComponent.StaticClass());
        if (a)
            for (let t = 0; t < a?.Num(); t++)
            {

                var r = a.Get(t);
                this.qgu || (this.qgu = []);
                this.qgu.push(r)
            }
        this.$W1 = this.GetSprite(0)
    }
    Clean()
    {

        this.ZH1 = void 0;
        this.e$1 = void 0
    }
    SetIndex(t)
    {

        this.Xy = t;
        this.cvl = t * FlagChallengeDefine_1.FLAG_CHALLENGE_EXP_PROGRESS_STEP
    }
    GetIndex()
    {

        return this.Xy
    }
    IsShowItem(t)
    {

        return t > this.cvl
    }
    IsHideItem(t)
    {

        return t <= this.cvl
    }
    Reset()
    {

        this.i$1 && (this.StopTweenOut(); this.$W1?.SetAlpha(1));
        this.Ggu;
        this.t$1 = !1;
        this.i$1 = !1;
        this.Ggu = !1
    }
    ShowItem()
    {

        this.SetUiActive(!0)
    }
    HideItem(t = 0)
    {

        this.SetUiActive(!1)
    }
    PlayTweenIn()
    {

        if (this.ZH1 && !this.t$1)
        {

            this.t$1 = !0;
            for (const t of this.ZH1) t.Play()
        }
    }
    PlayTweenOut()
    {

        if (this.e$1 && !this.i$1)
        {

            this.i$1 = !0;
            for (const t of this.e$1) t.Play()
        }
    }
    PlayTweenRed()
    {

        if (this.qgu)
        {

            this.Ggu = !0;
            for (const t of this.qgu) t.Play()
        }
    }
    StopTweenOut()
    {

        if (this.e$1 && this.i$1)
        {

            this.i$1 = !1;
            for (const t of this.e$1) t.Stop()
        }
    }
    PlayTweenAnim(t)
    {

        switch (t)
        {

            case 0:
                this.PlayTweenIn();
                break;
            case 1:
                this.PlayTweenOut();
                break;
            case 3:
                this.PlayTweenRed()
        }
    }
}
exports.FlagChallengeTempExpItem = FlagChallengeTempExpItem;
//# sourceMappingURL=FlagChallengeTempExpItem.js.map
