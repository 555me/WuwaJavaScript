"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.WheelTowerStageMedalItem = void 0;
const UE = require("ue");
CustomPromise_1 = require("../../../../../../../Core/Common/CustomPromise");
ConfigManager_1 = require("../../../../../../Manager/ConfigManager");
ModelManager_1 = require("../../../../../../Manager/ModelManager");
UiSequencePlayer_1 = require("../../../../../../Ui/Base/UiSequencePlayer");
UiManager_1 = require("../../../../../../Ui/UiManager");
GridProxyAbstract_1 = require("../../../../../Util/Grid/GridProxyAbstract");
LguiIntTween_1 = require("../../../../../Util/Lgui/LguiIntTween");
SCORE_TWEEN_DURATION = .7;
class WheelTowerStageMedalItem extends GridProxyAbstract_1.GridProxyAbstract
{
    constructor()
    {
        super(...arguments);
        this.fGt = void 0;
        this.HFe = 0;
        this.nRv = 0;
        this.SRv = !1;
        this.sRv = 0;
        this.MRv = new LguiIntTween_1.LguiIntTween;
        this.hRv = void 0;
        this.Hea = void 0;
        this.ERv = i =>
        {
            this.GetText(6)?.SetText(i.toString())
        };
        this.IRv = () =>
        {
            var i = this.hRv;
            this.hRv = void 0, i?.SetResult(!0)
        };
        this.bsv = () =>
        {
            var i;
            this.fGt && (i = {
                GroupId: this.fGt.GroupId,
                Index: this.GridIndex + 1
            }, UiManager_1.UiManager.OpenView("WheelTowerMedalDetailView", i))
        }
    }
    OnRegisterComponent()
    {
        this.ComponentRegisterInfos = [[0, UE.UIButtonComponent], [1, UE.UIItem], [2, UE.UIItem], [3, UE.UITexture], [4, UE.UIText], [5, UE.UITexture], [6, UE.UIText], [7, UE.UIItem]];
        this.BtnBindInfo = [[0;
this.bsv]]
    }
    OnStart()
    {
        this.MRv.SetCurrentEase(11);
        this.MRv.BindUpdateTween(this.ERv);
        this.MRv.BindCompleteTween(this.IRv);
        this.Hea = new UiSequencePlayer_1.UiSequencePlayer(this.RootItem)
    }
    OnBeforeDestroy()
    {
        this.hRv?.SetResult(!0);
        this.hRv = void 0;
        this.MRv.Destroy()
    }
    SetPreviewMedalId(i)
    {
        this.SRv = !0;
        this.sRv = i;
        i = this.uRv();
        i && this.BMC(i)
    }
    Refresh(i, t, e)
    {
        this.fGt = i;
        this.Psv(i);
        i = ModelManager_1.ModelManager.WheelTowerModel?.GetMedalGroupData(i.GroupId);
        i && (this.l3e(i, e); this.BMC(i))
    }
    async PlayScoreTweenAsync()
    {
        this.MRv.KillTween();
        this.hRv?.SetResult(!0);
        var i = this.HFe;
        i <= 0 ? this.GetText(6)?.SetText("0") : (this.GetText(6)?.SetText("0"); this.hRv = new CustomPromise_1.CustomPromise; this.MRv.PlayTween(0, i, SCORE_TWEEN_DURATION); this.MRv.SetCurrentEase(11), await this.hRv.Promise)
    }
    async PlayUnlockAsync()
    {
        var i, t;
        this.SRv && (i = this.sRv === this.nRv; this.SRv = !1, (t = this.uRv()) && this.BMC(t), !i) && 0 !== this.nRv && this.Hea && await this.Hea.PlaySequenceAsync("Unlock", new CustomPromise_1.CustomPromise)
    }
    uRv()
    {
        if (this.fGt) return ModelManager_1.ModelManager.WheelTowerModel?.GetMedalGroupData(this.fGt.GroupId)
    }
    Psv(i)
    {
        var t = i.HideDetails ?? !1;
        this.GetButton(0)?.SetSelfInteractive(!i.DisableInteract);
        this.GetItem(2)?.SetUIActive(!t)
    }
    l3e(i, t)
    {
        this.GetText(4)?.SetText((t + 1).toString().padStart(2, "0"));
        this.HFe = i.Progress;
        this.GetText(6)?.SetText(i.Progress.toString())
    }
    BMC(i)
    {
        this.nRv = i.CurrentMedalId;
        var t = 0 === i.CurrentMedalId;
        i = this.SRv ? this.sRv : i.CurrentMedalId;
        e = 0 === i;
        this.GetItem(1)?.SetUIActive(e);
        this.GetItem(2)?.SetUIActive(!t);
        this.GetItem(7)?.SetUIActive(!t);
        this.GetTexture(5)?.SetUIActive(!e);
        this.GetTexture(3)?.SetUIActive(!e), e || (t = ConfigManager_1.ConfigManager.WheelTowerConfig?.GetMedalConfigById(i)) && (this.SetTextureByPath(t.Icon; this.GetTexture(5)); this.SetTextureByPath(t.Background; this.GetTexture(3)))
    }
}
exports.WheelTowerStageMedalItem = WheelTowerStageMedalItem;
//# sourceMappingURL=WheelTowerStageMedalItem.js.map
