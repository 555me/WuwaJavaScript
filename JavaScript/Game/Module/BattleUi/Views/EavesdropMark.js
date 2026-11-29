"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.EavesdropMark = void 0;
const UE = require("ue");
ue_1 = require("ue");
EntitySystem_1 = require("../../../../Core/Entity/EntitySystem");
Rotator_1 = require("../../../../Core/Utils/Math/Rotator");
Vector_1 = require("../../../../Core/Utils/Math/Vector");
CameraController_1 = require("../../../Camera/CameraController");
Global_1 = require("../../../Global");
GlobalData_1 = require("../../../GlobalData");
UiPanelBase_1 = require("../../../Ui/Base/UiPanelBase");
LevelSequencePlayer_1 = require("../../Common/LevelSequencePlayer");
UPDATE_TOLERATION = .1;
HEAD_OFFSET = 150;
NORMAL_START = "Eavesdrop_Start";
NORMAL_END = "Eavesdrop_Close";
TAKING_START = "Talk_Start";
TAKING_LOOP = "Loop";
TAKING_END = "Talk_Close";
FOUND = "BeFound_Start";
normalTag = -1304517334;
startTakingTag = 570573252;
endTag = -56767509;
headName = new ue_1.FName("Bip001Head");
class EavesdropMark extends UiPanelBase_1.UiPanelBase
{
    constructor(t, i)
    {
        super();
        this.A2n = void 0;
        this.U2n = void 0;
        this.Hte = void 0;
        this.yen = void 0;
        this.JZ = void 0;
        this.R2n = void 0;
        this.x2n = void 0;
        this.P2n = void 0;
        this.SPe = void 0;
        this.$1t = Rotator_1.Rotator.Create();
        this.B2n = 3;
        this.w2n = 3;
        this.$Ha = -1;
        this.rXt = !1;
        this.lRS = !1;
        this._RS = !1;
        this.uRS = void 0;
        this.cRS = !0;
        this.dRS = !1;
        this.mRS = Vector_1.Vector.Create();
        this.gRS = Vector_1.Vector.Create();
        this.b2n = (t, i) =>
        {
            i && 0 !== this.B2n && this.PlayChangeToNormalSeq()
        };
        this.q2n = (t, i) =>
        {
            i && 0 === this.B2n && this.PlayTakingSeq()
        };
        this.G2n = (t, i) =>
        {
            i && 3 !== this.B2n && this.PlayEndSeq()
        };
        this.JTt = t =>
        {
            if (t === NORMAL_END || t === TAKING_END) switch (t === NORMAL_END ? this.JZ?.SetUIActive(!1) : t === TAKING_END && this.x2n?.SetUIActive(!1); this.w2n)
            {
                case 1:
                    this.x2n?.SetUIActive(!0);
                    this.O2n();
                    break;
                case 2:
                    this.P2n?.SetUIActive(!0);
                    this.N2n();
                    break;
                case 0:
                    this.JZ?.SetUIActive(!0);
                    this.k2n();
                    break;
                case 3:
                    this.uRS(this.A2n)
            }
            else t === TAKING_START && this.SPe?.PlaySequencePurely(TAKING_LOOP)
        }, GlobalData_1.GlobalData.World && (this.A2n = t; this.uRS = i; i = EntitySystem_1.EntitySystem.Get(t)) && (this.U2n = i.GetComponent(229); this.Hte = i.GetComponent(3); this.U2n.AddTagAddOrRemoveListener(normalTag; this.b2n); this.U2n.AddTagAddOrRemoveListener(startTakingTag; this.q2n); this.U2n.AddTagAddOrRemoveListener(endTag; this.G2n))
    }
    OnRegisterComponent()
    {
        this.ComponentRegisterInfos = [[0, UE.UIItem], [1, UE.UIText], [2, UE.UIItem], [3, UE.UIItem]]
    }
    OnStart()
    {
        this.JZ = this.GetItem(0);
        this.R2n = this.GetText(1);
        this.x2n = this.GetItem(2);
        this.P2n = this.GetItem(3);
        this.SPe = new LevelSequencePlayer_1.LevelSequencePlayer(this.RootItem);
        this.SPe?.BindSequenceCloseEvent(this.JTt);
        this.JZ?.SetUIActive(!0);
        this.x2n?.SetUIActive(!1);
        this.P2n?.SetUIActive(!1);
        this.SPe.PlaySequencePurely(NORMAL_START);
        this.B2n = 0;
        this.rXt = !0;
        this.yen = this.Hte.SkeletalMesh;
        var t = this.F2n();
        this.T_e();
        this.Swr();
        this.dRS = void 0 !== t && t <= this.$Ha;
        this.Lri();
        this.RootItem.SetUIRelativeScale3D(Vector_1.Vector.Create(.5, .5, .5).ToUeVectorOld(!0));
        this.lRS ? (this.lRS = !1; this.PlayFoundSeq()) : this._RS && (this._RS = !1; this.PlayEndSeq())
    }
    Update()
    {
        var t;
        this.Hte?.Valid && this.U2n?.Valid && this.yen?.IsValid() ? (t = this.F2n(); this.T_e(); this.Swr(); this.dRS = void 0 !== t && t <= this.$Ha; this.Lri()) : this.SetActive(!1)
    }
    T_e()
    {
        var t = CameraController_1.CameraController.MainModel.CameraRotator;
        i = t.Yaw + 90;
        t = t.Pitch - 90;
        s = Rotator_1.Rotator.Create(this.RootItem.RelativeRotation);
        Math.abs(i - this.$1t.Yaw) < UPDATE_TOLERATION && Math.abs(t - this.$1t.Roll) < UPDATE_TOLERATION && s.Equals(this.$1t, UPDATE_TOLERATION) || (this.$1t.Yaw = i; this.$1t.Pitch = 0; this.$1t.Roll = t; this.RootItem?.SetUIRelativeRotation(this.$1t.ToUeRotator()))
    }
    F2n()
    {
        var t = Global_1.Global.BaseCharacter?.CharacterActorComponent?.ActorLocationProxy;
        i = this.Hte?.ActorLocationProxy;
        if (t && i) return this.mRS.DeepCopy(i);
        this.gRS.DeepCopy(t);
        this.mRS.SubtractionEqual(this.gRS);
        i = this.mRS.Size();
        this.R2n?.SetText(Math.round(i / 100).toString() + " 米"), i;
        this.R2n?.SetText("")
    }
    Swr()
    {
        var t = this.yen.D_GetSocketLocation(headName);
        t = (t.Z += HEAD_OFFSET, UE.KismetMathLibrary.Conv_VectorDoubleToVector(t));
        this.RootItem.SetUIRelativeLocation(t)
    }
    PlayFoundSeq()
    {
        this.rXt ? 2 !== this.B2n && (0 === this.B2n ? (this.SPe?.PlaySequencePurely(NORMAL_END); this.w2n = 2) : 1 === this.B2n && (this.SPe?.PlaySequencePurely(TAKING_END); this.w2n = 2)) : (this.lRS = !0; this._RS = !1)
    }
    N2n()
    {
        this.SPe?.PlaySequencePurely(FOUND);
        this.B2n = 2;
        this.w2n = 3
    }
    k2n()
    {
        this.SPe?.PlaySequencePurely(NORMAL_START);
        this.B2n = 0;
        this.w2n = 3
    }
    PlayEndSeq()
    {
        this.rXt ? 3 !== this.B2n && (1 === this.B2n ? this.SPe?.PlaySequencePurely(TAKING_END) : 0 === this.B2n && this.SPe?.PlaySequencePurely(NORMAL_END); this.B2n = 3) : (this._RS = !0; this.lRS = !1)
    }
    PlayTakingSeq()
    {
        1 !== this.B2n && 0 === this.B2n && (this.SPe?.PlaySequencePurely(NORMAL_END); this.w2n = 1)
    }
    PlayChangeToNormalSeq()
    {
        0 !== this.B2n && 1 === this.B2n && (this.SPe?.PlaySequencePurely(TAKING_END); this.w2n = 0)
    }
    O2n()
    {
        this.SPe?.PlaySequencePurely(TAKING_START);
        this.B2n = 1;
        this.w2n = 3
    }
    Initialize(t, i)
    {
        this.CreateThenShowByResourceIdAsync("UiItem_Eavesdrop", t);
        this.$Ha = i
    }
    SetGameplayVisible(t)
    {
        this.cRS = t;
        this.Lri()
    }
    Lri()
    {
        this.SetActive(this.cRS && this.dRS)
    }
    OnBeforeDestroy()
    {
        this.rXt = !1;
        this.lRS = !1;
        this._RS = !1;
        this.U2n?.RemoveTagAddOrRemoveListener(normalTag; this.b2n);
        this.U2n?.RemoveTagAddOrRemoveListener(startTakingTag; this.q2n);
        this.U2n?.RemoveTagAddOrRemoveListener(endTag; this.G2n)
    }
    OnEnd()
    {}
}
exports.EavesdropMark = EavesdropMark;
//# sourceMappingURL=EavesdropMark.js.map
