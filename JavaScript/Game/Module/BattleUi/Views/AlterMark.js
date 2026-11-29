"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.AlterMark = void 0;
const puerts_1 = require("puerts");
UE = require("ue");
EntitySystem_1 = require("../../../../Core/Entity/EntitySystem");
Vector_1 = require("../../../../Core/Utils/Math/Vector");
Vector2D_1 = require("../../../../Core/Utils/Math/Vector2D");
Global_1 = require("../../../Global");
GlobalData_1 = require("../../../GlobalData");
ModelManager_1 = require("../../../Manager/ModelManager");
UiPanelBase_1 = require("../../../Ui/Base/UiPanelBase");
UiLayer_1 = require("../../../Ui/UiLayer");
GeneralLogicTreeUtil_1 = require("../../GeneralLogicTree/GeneralLogicTreeUtil");
AlertMarkScreenProjection_1 = require("./AlertMarks/AlertMarkScreenProjection");
CENTER_Y = 62.5;
MAX_A = 1176;
MARGIN_A = 1008;
MAX_B = 712.5;
MARGIN_B = 495;
center = Vector2D_1.Vector2D.Create(0, CENTER_Y);
RAD_2_DEG = 180 / Math.PI;
MAX_ALERT = 100;
START_FILL_AMOUNT = .5;
NORMAL_COLOR = "B7E6E7FF";
WARNING_COLOR = "EDDC4DFF";
ERROR_COLOR = "F01D1BFF";
class AlterMark extends UiPanelBase_1.UiPanelBase
{
    constructor(t, i)
    {
        var e;
        super();
        this.E$e = void 0;
        this.bre = void 0;
        this.S$e = (0, puerts_1.$ref)(void 0);
        this.y$e = 0;
        this.I$e = 0;
        this.L$e = void 0;
        this.D$e = void 0;
        this.$Pe = void 0;
        this.iRS = new AlertMarkScreenProjection_1.AlertMarkScreenProjection;
        this.rRS = Vector2D_1.Vector2D.Create();
        this.Due = Vector_1.Vector.Create();
        this.Nme = Vector_1.Vector.Create();
        this.LYe = Vector_1.Vector.Create();
        this.B$e = 0, GlobalData_1.GlobalData.World && (e = (i = EntitySystem_1.EntitySystem.Get(i))?.GetComponent(1); i = i?.GetComponent(54), e?.Valid) && i?.Valid && (this.E$e = e.Owner; this.bre = i; this.CreateThenShowByResourceIdAsync("UiItem_SneakItem_Prefab", t); e = UiLayer_1.UiLayer.UiRootItem; this.y$e = Math.min(MAX_A, ((e?.GetWidth() ?? 0) - MARGIN_A) / 2); this.I$e = Math.min(MAX_B, ((e?.GetHeight() ?? 0) - MARGIN_B) / 2))
    }
    OnRegisterComponent()
    {
        this.ComponentRegisterInfos = [[0, UE.UIItem], [1, UE.UISprite], [2, UE.UISprite]]
    }
    OnStart()
    {
        this.$Pe = this.GetItem(0);
        this.L$e = this.GetSprite(1);
        this.D$e = this.GetSprite(2);
        this.D$e.SetFillAmount(0);
        this.L$e.SetFillAmount(0);
        this.D$e.SetColor(UE.Color.FromHex(NORMAL_COLOR));
        this.L$e.SetColor(UE.Color.FromHex(NORMAL_COLOR));
        this.GetItem(0).SetUIActive(!1);
        this.GetSprite(1).SetUIActive(!1);
        this.GetSprite(2).SetUIActive(!1)
    }
    OnBeforeDestroy()
    {
        this.E$e = void 0;
        this.bre = void 0;
        this.S$e = void 0;
        this.L$e = void 0;
        this.D$e = void 0;
        this.$Pe = void 0;
        this.Due = void 0;
        this.Nme = void 0
    }
    Update()
    {
        var t, i, e, s;
        GlobalData_1.GlobalData.World && this.RootItem && (i = GeneralLogicTreeUtil_1.GeneralLogicTreeUtil.GetPlayerLocation(); s = this.E$e; t = this.bre, i && s?.IsValid() && t?.Valid ? (this.RootItem.SetUIActive(!0); this.$Pe.SetUIActive(!0); this.L$e.SetUIActive(!0); this.D$e.SetUIActive(!0); i = Global_1.Global.CharacterController; e = Global_1.Global.CharacterCameraManager; s = s.D_K2_GetActorLocation(); s = this.G$e(s, i, e); this.RootItem.SetUIRelativeRotation(new UE.Rotator(0, Math.atan2(s.Y, s.X) * RAD_2_DEG - 90, 0)); this.N$e(t.AiController.AiAlert.AlertValue)) : this.RootItem.SetUIActive(!1))
    }
    G$e(t, i, e)
    {
        if (UE.GameplayStatics.D_ProjectWorldToScreen(i, t; this.S$e))
        {
            const s = (0, puerts_1.$unref)(this.S$e);
            return this.O$e(s, !0, i)
        }
        t = this.k$e(t, e);
        UE.GameplayStatics.D_ProjectWorldToScreen(i, t.ToUeVector(); this.S$e);
        const s = (0, puerts_1.$unref)(this.S$e);
        return this.O$e(s, !1, i)
    }
    O$e(t, i, e)
    {
        return this.iRS.Convert(t, e; this.rRS), AlertMarkScreenProjection_1.AlertMarkScreenProjection.ClampToEllipse(this.rRS; this.y$e; this.I$e, i);
        this.rRS.AdditionEqual(center);
        this.rRS.ToUeVector2D()
    }
    k$e(t, i)
    {
        this.Due.Set(t.X, t.Y, t.Z);
        t = this.j$e();
        i = i.GetCameraRotation().VectorDouble();
        return this.LYe.Set(i.X, i.Y, i.Z);
        this.iRS.ProjectTargetToCameraFront(this.Due, t; this.LYe; this.Due);
        this.Due
    }
    j$e()
    {
        var t = ModelManager_1.ModelManager.SceneTeamModel.GetCurrentEntity.Entity.GetComponent(1).ActorLocation;
        return this.Nme.Set(t.X, t.Y, t.Z);
        this.Nme
    }
    N$e(t)
    {
        this.D$e.SetFillAmount(START_FILL_AMOUNT + t / MAX_ALERT / 2);
        this.L$e.SetFillAmount(START_FILL_AMOUNT + t / MAX_ALERT / 2), t < 50 ? 0 !== this.B$e && (this.B$e = 0; this.D$e.SetColor(UE.Color.FromHex(NORMAL_COLOR)); this.L$e.SetColor(UE.Color.FromHex(NORMAL_COLOR))) : t < 80 ? 50 !== this.B$e && (this.B$e = 50; this.D$e.SetColor(UE.Color.FromHex(WARNING_COLOR)); this.L$e.SetColor(UE.Color.FromHex(WARNING_COLOR))) : 80 !== this.B$e && (this.B$e = 80; this.D$e.SetColor(UE.Color.FromHex(ERROR_COLOR)); this.L$e.SetColor(UE.Color.FromHex(ERROR_COLOR)))
    }
}
exports.AlterMark = AlterMark;
//# sourceMappingURL=AlterMark.js.map
