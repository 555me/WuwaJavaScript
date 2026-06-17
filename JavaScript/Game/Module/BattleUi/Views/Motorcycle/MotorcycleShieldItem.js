"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.MotorcycleShieldItem = void 0;
const UE = require("ue");
TimerSystem_1 = require("../../../../../Core/Timer/TimerSystem");
ControllerHolder_1 = require("../../../../Manager/ControllerHolder");
UiPanelBase_1 = require("../../../../Ui/Base/UiPanelBase");
MotorcycleShieldPercentMachine_1 = require("./MotorcycleShieldPercentMachine");
BREAK_ANIM_TIME = 900;
class MotorcycleShieldItem extends UiPanelBase_1.UiPanelBase
{

    constructor()
    {

        super(...arguments);
        this.Pst = void 0;
        this.mdf = void 0;
        this.fdf = !1;
        this.gdf = void 0;
        this.Cdf = new MotorcycleShieldPercentMachine_1.MotorcycleShieldPercentMachine;
        this.ExistShield = !1;
        this.ExistShieldChanged = void 0;
        this.alf = (t, e, i) =>
        {

            this.n4l()
        }
    }
    OnRegisterComponent()
    {

        this.ComponentRegisterInfos = [[0, UE.UISprite], [1, UE.UINiagara]]
    }
    OnStart()
    {

        this.Cdf.Duration = 200;
        this.Pst = this.GetSprite(0);
        this.mdf = this.GetUiNiagara(1);
        this.mdf.SetUIActive(!1);
        this.n4l(!0);
        this.Ore()
    }
    OnAfterHide()
    {

        super.OnAfterHide();
        this.pdf()
    }
    OnBeforeDestroy()
    {

        this.kre();
        this.ZIf(!1);
        this.ExistShieldChanged = void 0
    }
    Ore()
    {

        ControllerHolder_1.ControllerHolder.FormationAttributeController.AddValueListener(16; this.alf), ControllerHolder_1.ControllerHolder.FormationAttributeController.AddMaxListener(16; this.alf)
    }
    kre()
    {

        ControllerHolder_1.ControllerHolder.FormationAttributeController.RemoveValueListener(16; this.alf), ControllerHolder_1.ControllerHolder.FormationAttributeController.RemoveMaxListener(16; this.alf)
    }
    n4l(t = !1)
    {

        var e = ControllerHolder_1.ControllerHolder.FormationAttributeController.GetValue(16);
        i = ControllerHolder_1.ControllerHolder.FormationAttributeController.GetMax(16);
        e = 0 < i ? e / i : 0;
        t ? (this.Cdf.Init(e); this.vdf(this.Cdf.GetCurPercent())) : (0 === this.Cdf.GetTargetPercent() && 0 !== this.Cdf.GetCurPercent() && 0 < e && (this.Cdf.Init(0); this.ydf()); this.Cdf.SetTargetPercent(e));
        this.ZIf(0 < e)
    }
    ZIf(t)
    {

        this.ExistShield !== t && (this.ExistShield = t; this.ExistShieldChanged?.())
    }
    vdf(t)
    {

        this.Pst?.SetFillAmount(t)
    }
    ydf()
    {

        this.fdf || (this.fdf = !0; this.mdf?.SetUIActive(!0); this.gdf = TimerSystem_1.TimerSystem.Delay(() =>
        {

            this.gdf = void 0;
            this.fdf = !1;
            this.mdf?.SetUIActive(!1)
        }, BREAK_ANIM_TIME))
    }
    pdf()
    {

        this.fdf && (this.fdf = !1; this.gdf && (TimerSystem_1.TimerSystem.Remove(this.gdf); this.gdf = void 0); this.mdf?.SetUIActive(!1))
    }
    Tick(t)
    {

        this.Cdf.Update(t) && (t = this.Cdf.GetCurPercent(); this.vdf(t); 0 === t) && this.ydf()
    }
}
exports.MotorcycleShieldItem = MotorcycleShieldItem;
//# sourceMappingURL=MotorcycleShieldItem.js.map
