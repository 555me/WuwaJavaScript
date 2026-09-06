"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.DangoBrawlBattleBuffItem = void 0;
const UE = require("ue");
Info_1 = require("../../../../../Core/Common/Info");
TimerSystem_1 = require("../../../../../Core/Timer/TimerSystem");
ConfigManager_1 = require("../../../../Manager/ConfigManager");
DangoBrawlDefine_1 = require("../../../Activity/ActivityContent/DangoBrawl/DangoBrawlDefine");
DangoBrawlSmallTips_1 = require("../../../Activity/ActivityContent/DangoBrawl/Views/ItemTips/DangoBrawlSmallTips");
LevelSequencePlayer_1 = require("../../../Common/LevelSequencePlayer");
GridProxyAbstract_1 = require("../../../Util/Grid/GridProxyAbstract");
class DangoBrawlBattleBuffItem extends GridProxyAbstract_1.GridProxyAbstract
{
    constructor()
    {
        super(...arguments);
        this.OnClickBuff = void 0;
        this.bsM = 0;
        this.DsM = 0;
        this.AsM = !1;
        this.Hea = void 0;
        this.UsM = void 0;
        this.BsM = void 0;
        this.xsM = () =>
        {
            DangoBrawlBattleBuffItem.ksM() && this.AsM && (this.GsM(); this.UsM?.ShowTips(!1))
        };
        this.OsM = () =>
        {
            DangoBrawlBattleBuffItem.ksM() && this.AsM && this.qsM()
        };
        this.BT1 = () =>
        {
            this.FsM();
            this.OnClickBuff?.(this.bsM)
        }
    }
    OnRegisterComponent()
    {
        this.ComponentRegisterInfos = [[0, UE.UITexture], [1, UE.UITextureTransitionComponent], [2, UE.UIText], [3, UE.UIButtonComponent], [4, UE.UIItem]];
        this.BtnBindInfo = [[3;
this.BT1]]
    }
    async OnBeforeStartAsync()
    {
        await this.NsM()
    }
    OnStart()
    {
        var t = this.GetTexture(0);
        i = this.GetUiTextureTransitionComponent(1);
        t?.SetUIActive(!1), i?.RootUIComp?.SetUIActive(!1);
        this.Hea = new LevelSequencePlayer_1.LevelSequencePlayer(this.GetRootItem())
    }
    OnBeforeDestroy()
    {
        this.VsM()
    }
    async NsM()
    {
        this.UsM = new DangoBrawlSmallTips_1.DangoBrawlSmallTips, await this.UsM.CreateByActorAsync(this.GetItem(4).GetOwner());
        this.UsM.SetUiActive(!1);
        var t = this.GetButton(3);
        t?.OnPointEnterCallBack.Bind(this.xsM), t?.OnPointExitCallBack.Bind(this.OsM)
    }
    VsM()
    {
        this.GsM();
        var t = this.GetButton(3);
        t?.OnPointEnterCallBack.Unbind(), t?.OnPointExitCallBack.Unbind()
    }
    HsM(t)
    {
        this.AsM = t;
        this.GetTexture(0)?.SetUIActive(!t);
        this.GetUiTextureTransitionComponent(1)?.RootUIComp?.SetUIActive(t), t || this.FsM()
    }
    jsM(t)
    {
        this.DsM = t;
        this.GetText(2)?.SetText(t <= 0 ? "" : t.toString())
    }
    Refresh(t, i, e)
    {
        this.Hea?.StopCurrentSequence(!1, !0);
        this.SAt(t);
        this.$sM(t)
    }
    async SAt(t)
    {
        this.bsM = t.ConfigId;
        t = ConfigManager_1.ConfigManager.DangoBrawlConfig.GetBuffConfigById(t.ConfigId);
        void 0 !== t && (this.UsM?.Refresh(t.Name ?? "", t.Desc ?? ""), await this.WsM(t.GrayIcon, t.Icon, t.HoldIcon))
    }
    async WsM(t, i, e)
    {
        var s = this.GetTexture(0);
        a = this.GetUiTextureTransitionComponent(1);
        void 0 !== s && void 0 !== a && await Promise.all([this.SetTextureAsync(t, s);
this.SetTextureTransitionByPath(i, a, 0);
this.SetTextureTransitionByPath(e, a, 1);
this.SetTextureTransitionByPath(e, a, 2)])
    }
    $sM(t)
    {
        var i = t.Operation;
        if (void 0 !== i) switch (i)
        {
            case 0:
                break;
            case 1:
                this.KsM(t);
                break;
            case 2:
                this.QsM(t);
                break;
            case 3:
                this.XsM()
        }
        else this.HsM(t.IsActivate);
        this.jsM(t.FloorValue)
    }
    KsM(t)
    {
        this.HsM(!0);
        this.jsM(t.FloorValue);
        this.Hea?.PlayLevelSequenceByName(DangoBrawlBattleBuffItem.YsM)
    }
    QsM(t)
    {
        var i = this.DsM;
        t = t.FloorValue;
        this.jsM(t), i < t && this.Hea?.PlayLevelSequenceByName(DangoBrawlBattleBuffItem.zsM)
    }
    XsM()
    {
        this.HsM(!1);
        this.jsM(0)
    }
    GetKey(t, i)
    {
        return t.ConfigId
    }
    static ksM()
    {
        return !Info_1.Info.IsMobileInputModel()
    }
    qsM()
    {
        this.GsM();
        this.BsM = TimerSystem_1.TimerSystem.Delay(() =>
        {
            this.BsM = void 0;
            this.UsM?.Hide()
        }, DangoBrawlDefine_1.DangoBrawlConst.TipsHoverHideDelayMs)
    }
    GsM()
    {
        this.BsM?.Remove();
        this.BsM = void 0
    }
    FsM()
    {
        this.GsM(), !0 === this.UsM?.GetActive() && this.UsM.Hide()
    }
}(exports.DangoBrawlBattleBuffItem = DangoBrawlBattleBuffItem).YsM = "BuffUp";
DangoBrawlBattleBuffItem.zsM = "BuffStart";
//# sourceMappingURL=DangoBrawlBattleBuffItem.js.map
