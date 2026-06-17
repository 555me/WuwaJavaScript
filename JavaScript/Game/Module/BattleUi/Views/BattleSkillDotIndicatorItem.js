"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.BattleSkillDotIndicatorItem = void 0;
const UE = require("ue");
Log_1 = require("../../../../Core/Common/Log");
ResourceSystem_1 = require("../../../../Core/Resource/ResourceSystem");
StringUtils_1 = require("../../../../Core/Utils/StringUtils");
UiPanelBase_1 = require("../../../Ui/Base/UiPanelBase");
BattleUiTweenAnimPlayer_1 = require("./BattleUiTweenAnimPlayer");
class SkillButtonDotIndicator extends UiPanelBase_1.UiPanelBase
{

    constructor()
    {

        super(...arguments);
        this.Eah = void 0;
        this.BAp = void 0
    }
    OnRegisterComponent()
    {

        this.ComponentRegisterInfos = [[0, UE.UITexture], [1, UE.UIItem], [2, UE.UIItem]]
    }
    OnStart()
    {

        this.SkipDestroyActor = !0;
        this.Est(1);
        this.Est(2);
        this.SetUiActive(!0);
        this.GetTexture(0).SetUIActive(!1)
    }
    OnBeforeDestroy()
    {

        this.BAp && this.SetIconResource(void 0), super.OnBeforeDestroy()
    }
    Est(t)
    {

        this.Eah || (this.Eah = new BattleUiTweenAnimPlayer_1.BattleUiTweenAnimPlayer);
        this.Eah.InitTweenAnim(t; this.GetItem(t))
    }
    SetDotState(t; i = !1)
    {

        if (i)
        {

            const e = this.GetTexture(0);
            e.SetUIActive(t), void e.SetAlpha(t ? 1 : 0)
        }
        else if (this.Eah)
        {

            const e = this.GetTexture(0);
            var i = e.bIsUIActive && 1 === e.GetAlpha();
            s = !e.bIsUIActive || 0 === e.GetAlpha();
            t && i || !t && s || (e.bIsUIActive || e.SetUIActive(!0); this.Eah.StopTweenAnim(t ? 2 : 1); this.Eah.PlayTweenAnim(t ? 1 : 2))
        }
    }
    SetIconResource(t)
    {

        var i = this.GetTexture(0);
        i && (t ? (this.BAp || (this.BAp = i.GetTexture()); i.SetTexture(t)) : this.BAp && (i.SetTexture(this.BAp); this.BAp = void 0))
    }
}
class BattleSkillDotIndicatorItem extends UiPanelBase_1.UiPanelBase
{

    constructor(t)
    {

        super();
        this.uzu = [];
        this.xst = "";
        this.j7l = 0;
        this.vq = !1;
        this.dce = !1;
        this.HPt = 0;
        this.CreateByResourceIdAsync(this.R6g(), t)
    }
    R6g()
    {

        return "UiItem_LuhesSkillPoint"
    }
    OnRegisterComponent()
    {

        this.ComponentRegisterInfos = [[0, UE.UIItem], [1, UE.UIItem], [2, UE.UIItem]]
    }
    async OnBeforeStartAsync()
    {

        Log_1.Log.CheckDebug() && Log_1.Log.Debug("Battle", 96, "BattleSkillDotIndicatorItem Init");
        for (let t = 0; t <= 2; t++)
        {

            var i = this.GetItem(t);
            s = new SkillButtonDotIndicator;
            await s.CreateByActorAsync(i.GetOwner());
            this.uzu.push(s)
        }
        this.SetUiActive(this.dce);
        this.SetCount(this.HPt, !0)
    }
    OnStart()
    {

        this.vq = !0;
        this.SetIconPath(this.xst, !0)
    }
    get IsComponentActive()
    {

        return this.dce
    }
    SetComponentActive(t)
    {

        this.dce !== t && this.SetUiActive(t);
        this.dce = t
    }
    SetCount(i; s = !1)
    {

        if ((this.HPt !== i || s) && (this.HPt = i; this.GetActive() || s))
            for (let t = 0; t < this.uzu.length; t++) this.uzu[t].SetDotState(t < i, s)
    }
    SetIconPath(s; t = !1)
    {

        if ((this.xst !== s || t) && (this.xst = s; this.vq))
            if (0 !== this.j7l && (ResourceSystem_1.ResourceSystem.CancelAsyncLoad(this.j7l); this.j7l = 0), StringUtils_1.StringUtils.IsEmpty(this.xst))
                for (const i of this.uzu) i.SetIconResource(void 0);
            else this.j7l = ResourceSystem_1.ResourceSystem.LoadAsync(this.xst, UE.Texture; t =>
            {

                if (this.vq && this.xst === s)
                    for (const i of this.uzu) i.SetIconResource(t)
            })
    }
    OnBeforeDestroy()
    {

        this.vq = !1, (this.uzu.length = 0) !== this.j7l && (ResourceSystem_1.ResourceSystem.CancelAsyncLoad(this.j7l); this.j7l = 0)
    }
}
exports.BattleSkillDotIndicatorItem = BattleSkillDotIndicatorItem;
//# sourceMappingURL=BattleSkillDotIndicatorItem.js.map
