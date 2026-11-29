"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.StalkAlertMark = void 0;
const puerts_1 = require("puerts");
UE = require("ue");
AudioController_1 = require("../../../../Core/Audio/AudioController");
Log_1 = require("../../../../Core/Common/Log");
EntitySystem_1 = require("../../../../Core/Entity/EntitySystem");
Rotator_1 = require("../../../../Core/Utils/Math/Rotator");
Vector_1 = require("../../../../Core/Utils/Math/Vector");
Vector2D_1 = require("../../../../Core/Utils/Math/Vector2D");
MathUtils_1 = require("../../../../Core/Utils/MathUtils");
AiAlertDefine_1 = require("../../../AI/Controller/AiAlert/AiAlertDefine");
Global_1 = require("../../../Global");
GlobalData_1 = require("../../../GlobalData");
ConfigManager_1 = require("../../../Manager/ConfigManager");
UiLayer_1 = require("../../../Ui/UiLayer");
GravityUtils_1 = require("../../../Utils/GravityUtils");
LevelSequencePlayer_1 = require("../../Common/LevelSequencePlayer");
GeneralLogicTreeUtil_1 = require("../../GeneralLogicTree/GeneralLogicTreeUtil");
AlertMarkScreenProjection_1 = require("./AlertMarks/AlertMarkScreenProjection");
EntityHeadIconItem_1 = require("./EntityHeadIconItem");
CENTER_Y = 62.5;
MAX_A = 1176;
MARGIN_A = 1008;
MAX_B = 712.5;
MARGIN_B = 495;
center = Vector2D_1.Vector2D.Create(0, CENTER_Y);
ADD_AUDIO_ID = "play_ui_fb_warn";
class StalkAlertMark extends EntityHeadIconItem_1.EntityHeadIconItem
{
    constructor(t, i)
    {
        super();
        this.Hte = void 0;
        this.eCt = void 0;
        this.tCt = void 0;
        this.iCt = void 0;
        this.S$e = (0, puerts_1.$ref)(void 0);
        this.AYe = Vector2D_1.Vector2D.Create();
        this.iRS = new AlertMarkScreenProjection_1.AlertMarkScreenProjection;
        this.oCt = Vector_1.Vector.Create();
        this.nCt = Vector_1.Vector.Create();
        this.pRS = Vector2D_1.Vector2D.Create();
        this.aCt = !1;
        this.cxS = !1;
        this.SPe = void 0;
        this.ez1 = void 0;
        this.y$e = 0;
        this.I$e = 0;
        this.hCt = 0;
        this.lCt = void 0;
        this.vRS = void 0;
        this.dxS = !1;
        this.bYe = t =>
        {
            var i = 7.776280778151;
            return 367.327774667328 / (1 + Math.pow(t / 537.430940553175, 1.11393060779131)) + i
        }, GlobalData_1.GlobalData.World && (this.InitEntityId(i); i = EntitySystem_1.EntitySystem.Get(i); this.Hte = i?.GetComponent(3); this.ez1 = i?.GetComponent(54); this.Hte?.Valid) && this.ez1?.Valid && (this.CreateThenShowByResourceIdAsync("UiItem_Alert", t); i = UiLayer_1.UiLayer.UiRootItem; this.y$e = Math.min(MAX_A, ((i?.GetWidth() ?? 0) - MARGIN_A) / 2); this.I$e = Math.min(MAX_B, ((i?.GetHeight() ?? 0) - MARGIN_B) / 2))
    }
    OnRegisterComponent()
    {
        this.ComponentRegisterInfos = [[0, UE.UISprite], [1, UE.UISprite], [2, UE.UIItem]]
    }
    OnStart()
    {
        this.eCt = this.GetSprite(0);
        this.tCt = this.GetSprite(1);
        this.iCt = this.GetItem(2);
        this.SPe = new LevelSequencePlayer_1.LevelSequencePlayer(this.RootItem);
        this.cxS && this.RefreshAlertValue();
        this.SetActive(!1), void 0 !== this.vRS && this.SetAlertIcon(this.vRS);
        this.dxS && this.ActivateFoundEffect()
    }
    Update()
    {
        GlobalData_1.GlobalData.World && this.RootItem && (this.Hte?.Valid && this.ez1?.Valid && this.Hte.Owner?.IsValid() ? (this.qYe(); this.aCt || this.N$e(), super.Update()) : this.SetActive(!1))
    }
    qYe()
    {
        var t, i, e;
        s = GeneralLogicTreeUtil_1.GeneralLogicTreeUtil.GetPlayerLocation();
        s && (i = Global_1.Global.CharacterController; this.Hte?.SkeletalMesh ? (this.oCt.DeepCopy(this.Hte.SkeletalMesh.D_K2_GetComponentLocation()), GravityUtils_1.GravityUtils.AddZnInGravityForActor(this.Hte; this.oCt; this.Hte.HalfHeight)) : this.oCt.DeepCopy(this.Hte.Owner.D_K2_GetActorLocation()), (e = UE.GameplayStatics.D_ProjectWorldToScreen(i; this.oCt.ToUeVector(); this.S$e)) || (t = Global_1.Global.CharacterCameraManager, Rotator_1.Rotator.Create(t.GetCameraRotation()).Vector(this.nCt); this.iRS.ProjectTargetToCameraFront(this.oCt, s; this.nCt; this.oCt), UE.GameplayStatics.D_ProjectWorldToScreen(i; this.oCt.ToUeVector(); this.S$e)); t = (0, puerts_1.$unref)(this.S$e); this.iRS.Convert(t, i; this.AYe); t = AlertMarkScreenProjection_1.AlertMarkScreenProjection.ClampToEllipse(this.AYe; this.y$e; this.I$e, e); i = this.AYe.AdditionEqual(center), t && (e = Vector_1.Vector.Distance(s; this.oCt); this.pRS.Set(0; this.bYe(e)), i.AdditionEqual(this.pRS)); this.RootItem.SetAnchorOffset(i.ToUeVector2D()); this.iCt?.SetUIActive(!t); this.iCt?.SetUIRelativeRotation(new UE.Rotator(0, 180 * Math.atan2(i.Y, i.X) / Math.PI, 0)))
    }
    N$e()
    {
        var t = this.ez1?.AiController.AiAlert.AlertValue ?? 0;
        this.eCt.SetFillAmount(MathUtils_1.MathUtils.Clamp(t, 0, AiAlertDefine_1.MAX_ALERT) / AiAlertDefine_1.MAX_ALERT);
        0 === this.hCt && 0 < t && (void 0 === this.lCt && (this.lCt = ConfigManager_1.ConfigManager.AudioConfig?.GetAudioPath(ADD_AUDIO_ID)?.Path); this.lCt) && AudioController_1.AudioController.PostEvent(this.lCt, void 0);
        this.hCt = t
    }
    SetAlertIcon(t)
    {
        this.vRS = t;
        this.tCt && (t = ConfigManager_1.ConfigManager.UiResourceConfig.GetResourcePath(t); this.SetSpriteByPath(t; this.tCt, !1))
    }
    StopUpdateAlertValue()
    {
        this.aCt = !0
    }
    RefreshAlertValue()
    {
        this.eCt ? (this.cxS = !1; this.N$e()) : this.cxS = !0
    }
    ActivateFoundEffect()
    {
        this.dxS = !0;
        this.SPe && (this.dxS = !1; this.SPe?.PlaySequencePurely("Show"); this.qYe())
    }
    CheckShowUiCondition()
    {
        var t = this.Hte?.Owner;
        return this.Hte?.Valid && this.ez1?.Valid && t?.IsValid() ? ((t = t.WasRecentlyRenderedOnScreen() || this.ez1.AiController.AiAlert.CheckInAlertRange() || 0 < this.ez1.AiController.AiAlert.AlertValue) && !this.GetActive() && (this.SetActive(!0); this.SPe?.PlaySequencePurely("Start")), !t && this.GetActive() && this.SetActive(!1), t) : (Log_1.Log.CheckError() && Log_1.Log.Error("AI", 43, "警戒NPC不能正常获取AiComponent"); this.SetActive(!1), !1)
    }
}
exports.StalkAlertMark = StalkAlertMark;
//# sourceMappingURL=StalkAlertMark.js.map
