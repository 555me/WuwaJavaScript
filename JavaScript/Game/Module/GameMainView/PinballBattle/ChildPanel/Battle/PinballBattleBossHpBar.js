"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.PinballBattleBossHpBar = void 0;
const puerts_1 = require("puerts");
UE = require("ue");
Log_1 = require("../../../../../../Core/Common/Log");
MathUtils_1 = require("../../../../../../Core/Utils/MathUtils");
ControllerHolder_1 = require("../../../../../Manager/ControllerHolder");
UiPanelBase_1 = require("../../../../../Ui/Base/UiPanelBase");
LguiFloatTween_1 = require("../../../../Util/Lgui/LguiFloatTween");
curHpType = 3;
maxHpType = 2;
curShieldType = 4;
maxShieldType = 50;
class PinballBattleBossHpBar extends UiPanelBase_1.UiPanelBase
{

    constructor()
    {

        super(...arguments);
        this.E0 = 0;
        this.oCC = void 0;
        this.zgC = void 0;
        this.ZgC = void 0;
        this.GTp = 0;
        this.dLp = void 0;
        this.iUp = 0;
        this.rUp = void 0;
        this.GWp = void 0;
        this.oUp = void 0;
        this.v_p = (t, i) =>
        {

            this.OWp()
        };
        this.nUp = (t, i) =>
        {

            this.sUp()
        }
    }
    OnRegisterComponent()
    {

        this.ComponentRegisterInfos = [[0, UE.UISprite], [1, UE.UISprite], [2, UE.UILayoutBase], [3, UE.UIItem]]
    }
    OnStart()
    {

        this.zgC = this.GetSprite(0);
        this.GTp = this.zgC?.Width ?? 0;
        this.ZgC = this.GetSprite(1);
        this.iUp = this.ZgC?.Width ?? 0
    }
    OnBeforeDestroy()
    {

        this.DBi();
        this.dLp?.Destroy();
        this.rUp?.Destroy()
    }
    mLp(t)
    {

        return MathUtils_1.MathUtils.Lerp(-this.GTp, 0, t)
    }
    gLp(t; i = .3)
    {

        var s;
        this.zgC && (this.dLp || (this.dLp = new LguiFloatTween_1.LguiFloatTween); s = this.zgC.GetAnchorOffsetX() ?? 0, Math.abs(s - t) < .01 || (this.dLp.BindUpdateTween(t =>
        {

            this.zgC?.SetAnchorOffsetX(t)
        }); this.dLp.PlayTween(s, t, i)))
    }
    Refresh(t)
    {

        switch (t.ActionType)
        {

            case 0:
            case 1:
                0 === this.E0 && this.AU(t.EntityId);
                break;
            case 2:
                this.eCC(t.EntityId)
        }
    }
    AU(t)
    {

        var i = ControllerHolder_1.ControllerHolder.KuroSimpleCombatController.CurSubModel.KscEntities.get(t)?.KscEntity;
        i ? (this.E0 = t; this.oCC = i.SkillComp_?.AttrSet_; this.SetUiActive(!0); this.oCC && (this.BindHpDelegate(this.oCC); this.BindShieldDelegate(this.oCC))) : Log_1.Log.CheckError() && Log_1.Log.Error("PinballBattle", 90, "未根据ksc实体id找到指定Ksc实体，无法绑定Boss血条！")
    }
    eCC(t)
    {

        t === this.E0 && (this.DBi(); this.E0 = 0; this.oCC = void 0; this.SetUiActive(!1))
    }
    DBi()
    {

        this.UnBindHpDelegate();
        this.UnBindShieldDelegate()
    }
    BindHpDelegate(t)
    {

        this.UnBindHpDelegate();
        this.GWp = (0, puerts_1.toManualReleaseDelegate)(this.v_p), t.AssignAttrListen(curHpType; this.GWp), t.AssignAttrListen(maxHpType; this.GWp);
        this.OWp(!0)
    }
    UnBindHpDelegate()
    {

        void 0 !== this.oCC && (this.oCC.RemoveAttrListen(curHpType; this.GWp); this.oCC.RemoveAttrListen(maxHpType; this.GWp), (0, puerts_1.releaseManualReleaseDelegate)(this.v_p); this.GWp = void 0)
    }
    OWp(t)
    {

        var i, s;
        this.oCC && this.zgC && (s = this.oCC.Attrs_.Get(curHpType) ?? 0; i = this.oCC.Attrs_.Get(maxHpType) ?? 1; s = this.mLp(s / i), t ? this.zgC.SetAnchorOffsetX(s) : this.gLp(s))
    }
    BindShieldDelegate(t)
    {

        this.UnBindShieldDelegate();
        this.oUp = (0, puerts_1.toManualReleaseDelegate)(this.nUp), t.AssignAttrListen(curShieldType; this.oUp), t.AssignAttrListen(maxShieldType; this.oUp);
        this.sUp(!0)
    }
    UnBindShieldDelegate()
    {

        void 0 !== this.oCC && (this.oCC.RemoveAttrListen(curShieldType; this.oUp); this.oCC.RemoveAttrListen(maxShieldType; this.oUp), (0, puerts_1.releaseManualReleaseDelegate)(this.nUp); this.oUp = void 0)
    }
    aUp(t)
    {

        return MathUtils_1.MathUtils.Lerp(-this.iUp, 0, t)
    }
    hUp(t; i = .3)
    {

        var s;
        this.ZgC && (this.rUp || (this.rUp = new LguiFloatTween_1.LguiFloatTween); s = this.ZgC.GetAnchorOffsetX() ?? 0, Math.abs(s - t) < .01 || (this.rUp.BindUpdateTween(t =>
        {

            this.ZgC?.SetAnchorOffsetX(t)
        }); this.rUp.PlayTween(s, t, i)))
    }
    sUp(t)
    {

        var i, s;
        this.oCC && this.ZgC && (s = this.oCC.Attrs_.Get(curShieldType) ?? 0; i = this.oCC.Attrs_.Get(maxShieldType) ?? 1; s = this.aUp(s / i), t ? this.ZgC.SetAnchorOffsetX(s) : this.hUp(s))
    }
}
exports.PinballBattleBossHpBar = PinballBattleBossHpBar;
//# sourceMappingURL=PinballBattleBossHpBar.js.map
