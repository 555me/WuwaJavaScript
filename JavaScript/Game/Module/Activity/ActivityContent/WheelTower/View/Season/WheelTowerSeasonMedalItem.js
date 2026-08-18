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
        this.UGv = 0;
        this.DGv = 0;
        this.xGv = 0;
        this.BGv = new LguiFloatTween_1.LguiFloatTween;
        this.kGv = void 0;
        this.Hea = void 0;
        this.GGv = i =>
        {
            this.GetSprite(8)?.SetFillAmount(i)
        };
        this.qGv = () =>
        {
            var i = this.kGv;
            this.kGv = void 0, i?.SetResult(!0)
        };
        this.zav = () =>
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
this.zav]]
    }
    OnStart()
    {
        this.BGv.SetCurrentEase(11);
        this.BGv.BindUpdateTween(this.GGv);
        this.BGv.BindCompleteTween(this.qGv);
        this.Hea = new UiSequencePlayer_1.UiSequencePlayer(this.RootItem)
    }
    OnBeforeDestroy()
    {
        this.kGv?.SetResult(!0);
        this.kGv = void 0;
        this.BGv.Destroy()
    }
    SetPreviewMedalId(i)
    {
        this.xGv = i;
        i = this.OGv();
        i && this.Zav(i)
    }
    Refresh(i, e, t)
    {
        this.fGt = i;
        this.Jav(i);
        var s;
        i = ModelManager_1.ModelManager.WheelTowerModel?.GetMedalGroupData(i.GroupId);
        i && (s = 0 === i.CurrentMedalId; this.GetItem(1)?.SetUIActive(s); this.GetItem(2)?.SetUIActive(!0); this.Nqe(i); this.Zav(i))
    }
    async PlayProgressTweenAsync()
    {
        this.BGv.KillTween();
        this.kGv?.SetResult(!0);
        var i = this.UGv;
        i <= 0 ? this.GetSprite(8)?.SetFillAmount(0) : (this.GetSprite(8)?.SetFillAmount(0); this.kGv = new CustomPromise_1.CustomPromise; this.BGv.PlayTween(0, i, PROGRESS_TWEEN_DURATION); this.BGv.SetCurrentEase(11), await this.kGv.Promise)
    }
    async PlayUnlockAsync()
    {
        var i;
        0 !== this.xGv && this.xGv !== this.DGv && (this.xGv = 0, (i = this.OGv()) && this.Zav(i); this.Hea) && await this.Hea.PlaySequenceAsync("Unlock", new CustomPromise_1.CustomPromise)
    }
    OGv()
    {
        if (this.fGt) return ModelManager_1.ModelManager.WheelTowerModel?.GetMedalGroupData(this.fGt.GroupId)
    }
    Jav(i)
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
        this.UGv = i;
        this.GetSprite(8)?.SetFillAmount(i)
    }
    Zav(i)
    {
        this.DGv = i.CurrentMedalId;
        var e = 0 !== i.CurrentMedalId ? i.CurrentMedalId : i.NextMedalId;
        e = 0 !== this.xGv ? this.xGv : e;
        e = ConfigManager_1.ConfigManager.WheelTowerConfig.GetMedalConfigById(e);
        e && (LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(6), e.Name, "S" + i.SeasonId); this.SetTextureByPath(e.Icon; this.GetTexture(4)); this.SetTextureByPath(e.Background; this.GetTexture(3)))
    }
}
exports.WheelTowerSeasonMedalItem = WheelTowerSeasonMedalItem;
//# sourceMappingURL=WheelTowerSeasonMedalItem.js.map
