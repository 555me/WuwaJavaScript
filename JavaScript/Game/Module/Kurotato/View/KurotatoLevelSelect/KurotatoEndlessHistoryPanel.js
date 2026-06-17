"use strict";
Object.defineProperty(exports, "__esModule", { value: !0 }), exports.KurotatoEndlessHistoryPanel = void 0;
const UE = require("ue"),
    ConfigManager_1 = require("../../../../Manager/ConfigManager"),
    UiPanelBase_1 = require("../../../../Ui/Base/UiPanelBase"),
    ActivityControllerHolder_1 = require("../../../Activity/ActivityControllerHolder"),
    LguiUtil_1 = require("../../../Util/LguiUtil");
class KurotatoEndlessHistoryPanel extends UiPanelBase_1.UiPanelBase { OnRegisterComponent() { this
                .ComponentRegisterInfos = [
                    [0, UE.UIText],
                    [1, UE.UIText],
                    [2, UE.UITexture],
                    [3, UE.UIText],
                    [4, UE.UITexture],
                    [5, UE.UIItem],
                    [6, UE.UIItem]
                ] } Refresh(e) { var i = e.HasHistory; if (this.GetItem(5)
                ?.SetUIActive(i), this.GetItem(6)
                ?.SetUIActive(!i), i) { this.GetText(0)
                    ?.SetText(e.HistoryKillNum.toString()), this.GetText(1)
                    ?.SetText(e.HistoryWave.toString()); var i = ActivityControllerHolder_1.ActivityControllerHolder
                    .KurotatoActivityController.GetActivityData()
                    .GetKurotatoRoleData(e.HistoryRoleId),
                    t = ConfigManager_1.ConfigManager.SkinConfig.GetRoleSkinConfig(i.RealRoleSkinId),
                    t = (this.SetTextureByPath(t.RoleHeadIconLarge, this.GetTexture(2)), LguiUtil_1.LguiUtil
                        .SetLocalTextNew(this.GetText(3), i.Name), ConfigManager_1.ConfigManager.KurotatoConfig
                        .GetWaveLevelConfigList()); for (const r of t)
                    if (r.WaveRange[0] <= e.HistoryWave && e.HistoryWave <= r.WaveRange[1]) { this.SetTextureByPath(
                            r.Icon, this.GetTexture(4)); break } } } } exports.KurotatoEndlessHistoryPanel =
    KurotatoEndlessHistoryPanel;
//# sourceMappingURL=KurotatoEndlessHistoryPanel.js.map
