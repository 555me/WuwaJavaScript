"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.configWeaponConfByIsShow = void 0;
const byte_buffer_1 = require("../../../RunTimeLibs/FlatBuffers/byte-buffer"),
    Stats_1 = require("../../Common/Stats"),
    ConfigCommon_1 = require("../../Config/ConfigCommon"),
    WeaponConf_1 = require("../Config/WeaponConf"),
    DB = "db_weapon.db",
    FILE = "w.武器基础配置.xlsx",
    TABLE = "WeaponConf",
    COMMAND = "select BinData from `WeaponConf` where IsShow = ?",
    KEY_PREFIX = "WeaponConfByIsShow",
    logPair = [
        ["数据库", DB],
        ["文件", FILE],
        ["表名", TABLE],
        ["语句", COMMAND]
    ];
let handleId = 0;
const initStat = Stats_1.Stat.CreateNoFlameGraph("configWeaponConfByIsShow.Init"),
    getConfigListStat = Stats_1.Stat.CreateNoFlameGraph("configWeaponConfByIsShow.GetConfigList"),
    CONFIG_LIST_STAT_PREFIX = "configWeaponConfByIsShow.GetConfigList(";
exports.configWeaponConfByIsShow = {
    Init: () => {
        initStat?.Start(), handleId = ConfigCommon_1.ConfigCommon.InitDataStatement(handleId, DB, COMMAND),
            initStat?.Stop()
    },
    GetConfigList: (o, n = !0) => {
        ConfigCommon_1.ConfigCommon.AllConfigStatementStat.Start(), getConfigListStat?.Start();
        var i = Stats_1.Stat.CreateNoFlameGraph(CONFIG_LIST_STAT_PREFIX + `#${o})`),
            t = (i?.Start(), ConfigCommon_1.ConfigCommon.CheckStatement(handleId, ...logPair));
        if (t) {
            if (n) {
                var e = KEY_PREFIX + `#${o})`;
                const f = ConfigCommon_1.ConfigCommon.GetConfig(e);
                if (f) return i?.Stop(), getConfigListStat?.Stop(), ConfigCommon_1.ConfigCommon
                    .AllConfigStatementStat.Stop(), f
            }
            if (t = ConfigCommon_1.ConfigCommon.BindBool(handleId, 1, o, ...logPair)) {
                const f = new Array;
                for (;;) {
                    if (1 !== ConfigCommon_1.ConfigCommon.Step(handleId, !1, ...logPair, ["IsShow", o])) break;
                    var C = void 0;
                    if ([t, C] = ConfigCommon_1.ConfigCommon.GetValue(handleId, 0, ...logPair, ["IsShow", o]), !
                        t) return ConfigCommon_1.ConfigCommon.Reset(handleId, ...logPair), i?.Stop(),
                        getConfigListStat?.Stop(), void ConfigCommon_1.ConfigCommon.AllConfigStatementStat
                        .Stop();
                    C = WeaponConf_1.WeaponConf.getRootAsWeaponConf(new byte_buffer_1.ByteBuffer(new Uint8Array(
                        C.buffer)));
                    f.push(C)
                }
                return n && (e = KEY_PREFIX + `#${o})`, ConfigCommon_1.ConfigCommon.SaveConfig(e, f, f.length)),
                    ConfigCommon_1.ConfigCommon.Reset(handleId, ...logPair), i?.Stop(), getConfigListStat
                    ?.Stop(), ConfigCommon_1.ConfigCommon.AllConfigStatementStat.Stop(), f
            }
            ConfigCommon_1.ConfigCommon.Reset(handleId, ...logPair)
        }
        i?.Stop(), getConfigListStat?.Stop(), ConfigCommon_1.ConfigCommon.AllConfigStatementStat.Stop()
    }
};
//# sourceMappingURL=WeaponConfByIsShow.js.map
