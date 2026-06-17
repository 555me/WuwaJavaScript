"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.SlowTimeUnit = void 0;
const UE = require("ue");
CustomPromise_1 = require("../../../../Core/Common/CustomPromise");
TimerSystem_1 = require("../../../../Core/Timer/TimerSystem");
LevelSequencePlayer_1 = require("../../Common/LevelSequencePlayer");
HudUnitBase_1 = require("../HudUnitBase");
CLOSE_ANIM_TIME = 300;
class SlowTimeUnit extends HudUnitBase_1.HudUnitBase
{

    constructor()
    {

        super(...arguments);
        this.SPe = void 0;
        this.Pst = void 0;
        this.Gca = void 0;
        this.OTu = void 0;
        this.kG = new UE.Vector(1, 1, 1);
        this.IWu = !1;
        this.uat = void 0;
        this.j3 = void 0;
        this.Nml = !1
    }
    OnRegisterComponent()
    {

        this.ComponentRegisterInfos = [[0, UE.UIItem], [1, UE.UIItem], [2, UE.UISprite], [3, UE.UINiagara], [4, UE.UINiagara], [5, UE.UIItem], [6, UE.UIItem]]
    }
    OnStart()
    {

        super.OnStart();
        this.SPe = new LevelSequencePlayer_1.LevelSequencePlayer(this.RootItem);
        this.Pst = this.GetSprite(2);
        this.Gca = this.GetItem(5);
        this.OTu = this.GetItem(1);
        this.SetTranslucence(this.IWu);
        this.InitTweenAnim(6)
    }
    OnBeforeDestroy()
    {

        this.StopTweenAnim(6), super.OnBeforeDestroy();
        this.SPe?.Clear();
        this.SPe = void 0;
        this.Pst = void 0;
        this.OTu = void 0;
        this.XWu();
        this.BCe()
    }
    OnBeforeShow()
    {

        this.SPe.PlaySequencePurely("Start")
    }
    async OnBeforeHideAsync()
    {

        this.SPe.StopCurrentSequence();
        this.SPe.PlaySequencePurely("Close");
        this.XWu();
        this.BCe();
        this.uat = new CustomPromise_1.CustomPromise;
        this.j3 = TimerSystem_1.TimerSystem.Delay(() =>
        {

            this.j3 = void 0;
            this.XWu()
        }, CLOSE_ANIM_TIME), await this.uat.Promise
    }
    XWu()
    {

        this.uat && (this.uat.SetResult(); this.uat = void 0)
    }
    BCe()
    {

        this.j3 && (TimerSystem_1.TimerSystem.Remove(this.j3); this.j3 = void 0)
    }
    SetTranslucence(i)
    {

        this.IWu = i;
        this.OTu && (i && this.bMc(!1); this.wZu(); this.Pst?.SetUIActive(i))
    }
    wZu()
    {

        this.OTu?.SetAlpha(this.IWu ? .5 : 1)
    }
    UpdateProgress(i, s)
    {

        this.Pst && (this.kG.X = i = 0 < s ? i / s : 0; this.Pst.SetUIItemScale(this.kG); this.Gca.SetUIItemScale(this.kG); this.GetUiNiagara(3).SetNiagaraVarFloat("Dissolve", i); this.GetUiNiagara(4).SetNiagaraVarFloat("Dissolve", i); s = 0 != i && 1 != i && !this.IWu; this.Gca.SetUIActive(s); this.bMc(i < .3 && !this.IWu))
    }
    bMc(i)
    {

        this.Nml !== i && ((this.Nml = i) ? this.PlayTweenAnim(6) : (this.StopTweenAnim(6); this.wZu()))
    }
}
exports.SlowTimeUnit = SlowTimeUnit;
//# sourceMappingURL=SlowTimeUnit.js.map
