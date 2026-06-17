"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.RoleLangCustomLangSelectItem = void 0;
const UE = require("ue"),
    AudioSystem_1 = require("../../../../../Core/Audio/AudioSystem"),
    ConfigManager_1 = require("../../../../Manager/ConfigManager"),
    ModelManager_1 = require("../../../../Manager/ModelManager"),
    GridProxyAbstract_1 = require("../../../Util/Grid/GridProxyAbstract"),
    LguiUtil_1 = require("../../../Util/LguiUtil");
class RoleLangCustomLangSelectItem extends GridProxyAbstract_1.GridProxyAbstract {
        constructor() {
            super(...arguments), this.OnToggleStateChangedCallback = void 0, this.OnToggleSelectedCheck = void 0,
                this.CheckCurrentIsPlayingCallback = void 0, this.OnPlayAudioCallback = void 0, this.ItemData =
                void 0, this.AudioEventHandle = void 0, this.rl0 = () => !0, this.sui = t => {
                    this.OnToggleStateChangedCallback?.(this.ItemData)
                }, this.ol0 = () => {
                    this.OnPlayAudioCallback?.(this.ItemData), this.RefreshButtonState()
                }, this.nl0 = () => {}, this.sl0 = () => {}
        }
        OnRegisterComponent() {
            this.ComponentRegisterInfos = [
                [0, UE.UIExtendToggle],
                [1, UE.UIText],
                [2, UE.UIText],
                [3, UE.UIItem],
                [4, UE.UISprite],
                [5, UE.UIText],
                [6, UE.UIButtonComponent],
                [7, UE.UISprite],
                [8, UE.UISprite],
                [9, UE.UIButtonComponent],
                [10, UE.UIButtonComponent],
                [11, UE.UISprite],
                [12, UE.UISprite],
                [13, UE.UISprite],
                [14, UE.UISprite],
                [15, UE.UISprite],
                [16, UE.UISprite],
                [17, UE.UISprite]
            ], this.BtnBindInfo = [
                [6, this.ol0],
                [9, this.nl0],
                [10, this.sl0]
            ]
        }
        OnStart() {
            this.GetExtendToggle(0)
                .CanExecuteChange.Bind(this.rl0), this.GetExtendToggle(0)
                .OnStateChange.Add(this.sui)
        }
        Refresh(t, i, e) {
            this.ItemData = t;
            var s = ConfigManager_1.ConfigManager.MenuBaseConfig.GetRoleLangCustomConfigById(t.LangIndex),
                s = (LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(1), s.Text), ConfigManager_1.ConfigManager
                    .RoleFavorConfig.GetFavorRoleInfoConfig(t.RoleId));
            s && (0 === t.LangIndex ? this.GetText(2)
                    .ShowTextNew(s.CVNameCn) : 1 === t.LangIndex ? this.GetText(2)
                    .ShowTextNew(s.CVNameEn) : 2 === t.LangIndex ? this.GetText(2)
                    .ShowTextNew(s.CVNameJp) : 3 === t.LangIndex && this.GetText(2)
                    .ShowTextNew(s.CVNameKo)), this.RefreshStateTag(), this.RefreshButtonState(), void 0 !== this
                .AudioEventHandle && (AudioSystem_1.AudioSystem.ExecuteAction(this.AudioEventHandle, 0), this
                    .AudioEventHandle = void 0), this.OnToggleSelectedCheck && this.SetSelected(this
                    .OnToggleSelectedCheck(t))
        }
        RefreshStateTag() {
            var i = ModelManager_1.ModelManager.RoleLangCustomModel.GetRoleLangType(this.ItemData.RoleId) === this
                .ItemData.LangIndex,
                t = i || !1;
            if (this.GetItem(3)
                .SetUIActive(t), t) {
                let t = "";
                t = i ? "Label_VoiceDIY_Use" : "Label_VoiceDIY_Not_Downloaded", this.GetText(5)
                    .ShowTextNew(t), this.GetSprite(14)
                    .SetUIActive(!1), this.GetSprite(15)
                    .SetUIActive(!1), this.GetSprite(16)
                    .SetUIActive(!1), this.GetSprite(17)
                    .SetUIActive(i), i && this.GetSprite(4)
                    ?.SetColor(RoleLangCustomLangSelectItem.Zx0)
            }
        }
        RefreshButtonState() {
            var t = ModelManager_1.ModelManager.RoleLangCustomModel.CheckIsDownloadComplete(this.ItemData.RoleId,
                this.ItemData.LangIndex);
            this.GetButton(6)
                .RootUIComp.SetUIActive(t);
            this.GetButton(9)
                .RootUIComp.SetUIActive(!1), this.GetButton(10)
                .RootUIComp.SetUIActive(!1), t && (t = this.CheckCurrentIsPlayingCallback?.(this.ItemData) ?? !1,
                    this.GetSprite(7)
                    .SetUIActive(!t), this.GetSprite(8)
                    .SetUIActive(t))
        }
        SetSelected(t, i = !1) {
            this.GetExtendToggle(0)
                .SetToggleState(t ? 1 : 0, i)
        }
    }(exports.RoleLangCustomLangSelectItem = RoleLangCustomLangSelectItem)
    .eB0 = UE.Color.FromHex("#99a4ad"), RoleLangCustomLangSelectItem.tB0 = UE.Color.FromHex("#dae4e5"),
    RoleLangCustomLangSelectItem.Zx0 = UE.Color.FromHex("#79e4b5");
//# sourceMappingURL=RoleLangCustomLangSelectItem.js.map
