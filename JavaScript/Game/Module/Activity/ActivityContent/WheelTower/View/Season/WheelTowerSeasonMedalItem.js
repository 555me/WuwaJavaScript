"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.WheelTowerSeasonMedalItem = void 0;
const UE = require("ue");
CustomPromise_1 = require("../../../../../../../Core/Common/CustomPromise");
ConfigManager_1 = require("../../../../../../Manager/ConfigManager");
ModelManager_1 = require("../../../../../../Manager/ModelManager");
UiSequencePlayer_1 = require("../../../../../../Ui/Base/UiSequencePlayer");
UiManager_1 = require("../../../../../../Ui/UiManager");
GridProxyAbstract_1 = require("../../../../../Util/Grid/GridProxyAbstract");
LguiFloatTween_1 = require("../../../../../Util/Lgui/LguiFloatTween");
LguiUtil_1 = require("../../../../../Util/LguiUtil");
PROGRESS_TWEEN_DURATION = .7;
class WheelTowerSeasonMedalItem extends GridProxyAbstract_1.GridProxyAbstract
{
    constructor()
    {
        super(...arguments);
        this.fGt = void 0;
        this.oRv = 0;
        this.nRv = 0;
        this.sRv = 0;
        this.aRv = new LguiFloatTween_1.LguiFloatTween;
        this.hRv = void 0;
        this.Hea = void 0;
        this.lRv = i =>
        {
            this.GetSprite(8)?.SetFillAmount(i)
        };
        this._Rv = () =>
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
        this.ComponentRegisterInfos = [[0, UE.UIButtonComponent], [1, UE.UIItem], [2, UE.UIItem], [3, UE.UITexture], [4, UE.UITexture], [5, UE.UIItem], [6, UE.UIText], [7, UE.UIText], [8, UE.UISprite], [9, UE.UIItem]];
        this.BtnBindInfo = [[0;
this.bsv]]
    }
    OnStart()
    {
        this.aRv.SetCurrentEase(11);
        this.aRv.BindUpdateTween(this.lRv);
        this.aRv.BindCompleteTween(this._Rv);
        this.Hea = new UiSequencePlayer_1.UiSequencePlayer(this.RootItem)
    }
    OnBeforeDestroy()
    {
        this.hRv?.SetResult(!0);
        this.hRv = void 0;
        this.aRv.Destroy()
    }
    SetPreviewMedalId(i)
    {
        this.sRv = i;
        i = this.uRv();
        i && this.Asv(i)
    }
    Refresh(i, e, t)
    {
        this.fGt = i;
        this.Psv(i);
        var s;
        i = ModelManager_1.ModelManager.WheelTowerModel?.GetMedalGroupData(i.GroupId);
        i && (s = 0 === i.CurrentMedalId; this.GetItem(1)?.SetUIActive(s); this.GetItem(2)?.SetUIActive(!0); this.Nqe(i); this.Asv(i))
    }
    async PlayProgressTweenAsync()
    {
        this.aRv.KillTween();
        this.hRv?.SetResult(!0);
        var i = this.oRv;
        i <= 0 ? this.GetSprite(8)?.SetFillAmount(0) : (this.GetSprite(8)?.SetFillAmount(0); this.hRv = new CustomPromise_1.CustomPromise; this.aRv.PlayTween(0, i, PROGRESS_TWEEN_DURATION); this.aRv.SetCurrentEase(11), await this.hRv.Promise)
    }
    async PlayUnlockAsync()
    {
        var i;
        0 !== this.sRv && this.sRv !== this.nRv && (this.sRv = 0, (i = this.uRv()) && this.Asv(i); this.Hea) && await this.Hea.PlaySequenceAsync("Unlock", new CustomPromise_1.CustomPromise)
    }
    uRv()
    {
        if (this.fGt) return ModelManager_1.ModelManager.WheelTowerModel?.GetMedalGroupData(this.fGt.GroupId)
    }
    Psv(i)
    {
        this.GetButton(0)?.SetSelfInteractive(!i.DisableInteract);
        this.GetItem(5)?.SetUIActive(!i.HideDetails);
        this.GetItem(9)?.SetUIActive(!i.IsLast)
    }
    Nqe(i)
    {
        var e = i.CurrentTarget;
        i = 0 < e ? Math.min(i.Progress, e) : i.Progress;
        i = (this.GetText(7)?.SetText(`<color=#ffffff>${i}</color>/<color=#b3b3b3>${e}</color>`), 0 < e ? i / e : 0);
        this.oRv = i;
        this.GetSprite(8)?.SetFillAmount(i)
    }
    Asv(i)
    {
        this.nRv = i.CurrentMedalId;
        var e = 0 !== i.CurrentMedalId ? i.CurrentMedalId : i.NextMedalId;
        e = 0 !== this.sRv ? this.sRv : e;
        e = ConfigManager_1.ConfigManager.WheelTowerConfig.GetMedalConfigById(e);
        e && (LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(6), e.Name, "S" + i.SeasonId); this.SetTextureByPath(e.Icon; this.GetTexture(4)); this.SetTextureByPath(e.Background; this.GetTexture(3)))
    }
}
exports.WheelTowerSeasonMedalItem = WheelTowerSeasonMedalItem;
//# sourceMappingURL=WheelTowerSeasonMedalItem.js.map
