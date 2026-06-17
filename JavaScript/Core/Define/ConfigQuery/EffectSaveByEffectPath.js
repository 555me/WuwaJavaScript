"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.configEffectSaveByEffectPath = void 0;
const byte_buffer_1 = require("../../../RunTimeLibs/FlatBuffers/byte-buffer"),
    Stats_1 = require("../../Common/Stats"),
    ConfigCommon_1 = require("../../Config/ConfigCommon"),
    EffectSave_1 = require("../Config/EffectSave"),
    DB = "db_effectsave.db",
    FILE = "t.特效保留.xlsx",
    TABLE = "EffectSave",
    COMMAND = "select BinData from `EffectSave` where EffectPath = ?",
    KEY_PREFIX = "EffectSaveByEffectPath",
    logPair = [
        ["数据库", DB],
        ["文件", FILE],
        ["表名", TABLE],
        ["语句", COMMAND]
    ];
let handleId = 0;
const initStat = Stats_1.Stat.CreateNoFlameGraph("configEffectSaveByEffectPath.Init"),
    getConfigStat = Stats_1.Stat.CreateNoFlameGraph("configEffectSaveByEffectPath.GetConfig"),
    CONFIG_STAT_PREFIX = "configEffectSaveByEffectPath.GetConfig(";
exports.configEffectSaveByEffectPath = {
    Init: () => {
        initStat?.Start(), handleId = ConfigCommon_1.ConfigCommon.InitDataStatement(handleId, DB, COMMAND),
            initStat?.Stop()
    },
    GetConfig: (t, e = !0) => {
        ConfigCommon_1.ConfigCommon.AllConfigStatementStat.Start(), getConfigStat?.Start();
        var o = Stats_1.Stat.CreateNoFlameGraph(CONFIG_STAT_PREFIX + `#${t})`),
            f = (o?.Start(), ConfigCommon_1.ConfigCommon.CheckStatement(handleId, ...logPair));
        if (f) {
            if (e) {
                var n = KEY_PREFIX + `#${t})`;
                const i = ConfigCommon_1.ConfigCommon.GetConfig(n);
                if (i) return o?.Stop(), getConfigStat?.Stop(), ConfigCommon_1.ConfigCommon
                    .AllConfigStatementStat.Stop(), i
            }
            if (f = ConfigCommon_1.ConfigCommon.BindString(handleId, 1, t, ...logPair) && 0 < ConfigCommon_1
                .ConfigCommon.Step(handleId, !0, ...logPair, ["EffectPath", t])) {
                n = void 0;
                if ([f, n] = ConfigCommon_1.ConfigCommon.GetValue(handleId, 0, ...logPair, ["EffectPath", t]),
                    f) {
                    const i = EffectSave_1.EffectSave.getRootAsEffectSave(new byte_buffer_1.ByteBuffer(
                        new Uint8Array(n.buffer)));
                    return e && (f = KEY_PREFIX + `#${t})`, ConfigCommon_1.ConfigCommon.SaveConfig(f, i)),
                        ConfigCommon_1.ConfigCommon.Reset(handleId, ...logPair), o?.Stop(), getConfigStat
                        ?.Stop(), ConfigCommon_1.ConfigCommon.AllConfigStatementStat.Stop(), i
                }
            }
            ConfigCommon_1.ConfigCommon.Reset(handleId, ...logPair)
        }
        o?.Stop(), getConfigStat?.Stop(), ConfigCommon_1.ConfigCommon.AllConfigStatementStat.Stop()
    }
};
//# sourceMappingURL=EffectSaveByEffectPath.js.map
